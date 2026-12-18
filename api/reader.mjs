import { createHmac, randomUUID } from 'node:crypto';
import { createRedisStore } from '../server/reader-store.mjs';

export const choices = ['schools', 'community', 'online'];
const cookieName = 'echoes_reader';
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

class RequestError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
  }
}

async function readBody(request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) {
    throw new RequestError(415, 'invalid');
  }
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  if (reader) {
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 8192) {
          void reader.cancel();
          throw new RequestError(413, 'invalid');
        }
        body += decoder.decode(value, { stream: true });
      }
      body += decoder.decode();
    } finally {
      reader.releaseLock();
    }
  }
  try {
    const parsed = JSON.parse(body);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
  } catch {}
  throw new RequestError(400, 'invalid');
}

export function createReaderHandler(store, { secure = true, secret = randomUUID() } = {}) {
  return async function handleReader(request) {
    const url = new URL(request.url);
    const cookie = request.headers.get('cookie')?.match(/(?:^|;\s*)echoes_reader=([^;]+)/)?.[1];
    const voter = idPattern.test(cookie || '') ? cookie : randomUUID();
    const headers = new Headers({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    if (voter !== cookie) {
      headers.set('Set-Cookie', cookieName + '=' + voter + '; Path=/api/reader; Max-Age=31536000; HttpOnly; SameSite=Lax' + (secure ? '; Secure' : ''));
    }
    const json = (value, status = 200) => Response.json(value, { status, headers });

    try {
      if (request.method !== 'GET' && request.method !== 'POST') {
        headers.set('Allow', 'GET, POST');
        return json({ error: 'method' }, 405);
      }
      if (!store) return json({ error: 'unavailable' }, 503);
      if (request.method === 'GET') {
        const cursor = url.searchParams.get('before') ?? '';
        if (cursor && !/^[1-9]\d{0,14}$/.test(cursor)) throw new RequestError(400, 'invalid');
        return json(await store.read(voter, cursor));
      }
      if (request.headers.get('origin') !== url.origin) throw new RequestError(403, 'invalid');
      if (voter !== cookie) throw new RequestError(409, 'session');
      const data = await readBody(request);
      const ip = request.headers.get('x-vercel-forwarded-for') || 'unknown';
      const network = createHmac('sha256', secret).update(ip).digest('hex').slice(0, 32);
      let accepted;
      if (data.action === 'vote' && choices.includes(data.choice)) {
        accepted = await store.vote(voter, data.choice, network);
      } else if (data.action === 'comment') {
        const name = typeof data.name === 'string' ? data.name.trim().replace(/\s+/g, ' ') : '';
        const body = typeof data.body === 'string' ? data.body.replace(/\r\n?/g, '\n').trim() : '';
        if (!name || name.length > 50 || body.length < 5 || body.length > 800 ||
            typeof data.id !== 'string' || !idPattern.test(data.id) || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(name + body) ||
            data.website) throw new RequestError(400, 'invalid');
        const id = createHmac('sha256', secret).update(voter + ':' + data.id).digest('hex').slice(0, 32);
        accepted = await store.comment(voter, { id, name, body, createdAt: new Date().toISOString() }, network);
      } else {
        throw new RequestError(400, 'invalid');
      }
      if (!accepted) return json({ error: 'limit' }, 429);
      return json(await store.read(voter, ''));
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.message }, error.status);
      console.error('Reader storage request failed', error.name);
      return json({ error: 'unavailable' }, 503);
    }
  };
}

const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const redis = url && token ? createRedisStore({ url, token }) : null;

export default { fetch: createReaderHandler(redis, { secret: token }) };
