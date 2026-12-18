import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { createReaderHandler } from '../api/reader.mjs';
import { createLocalReaderStore } from './local-reader-store.mjs';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, extname, sep, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL(process.argv[2] === 'dist' ? '../dist' : '../public', import.meta.url));
const port = Number(process.argv[3] || process.env.PORT || 5173);
const readerPath = process.env.READER_DEV_DB || fileURLToPath(new URL('../.reader.sqlite', import.meta.url));
const handleReader = createReaderHandler(createLocalReaderStore(readerPath), { secure: false, secret: 'local-preview' });
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json; charset=utf-8'
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://' + request.headers.host);
    if (url.pathname === '/api/reader') {
      const method = request.method;
      const init = { method, headers: request.headers };
      if (method !== 'GET' && method !== 'HEAD') {
        init.body = Readable.toWeb(request);
        init.duplex = 'half';
      }
      const result = await handleReader(new Request(url, init));
      response.writeHead(result.status, Object.fromEntries(result.headers));
      return response.end(await result.text());
    }
    if (!['GET', 'HEAD'].includes(request.method)) return response.writeHead(405).end();
    const pathname = decodeURIComponent(url.pathname);
    let file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + sep)) return response.writeHead(404).end('Page unavailable.');
    let info = await stat(file);
    if (info.isDirectory()) {
      file = join(file, 'index.html');
      info = await stat(file);
    }
    if (!info.isFile()) return response.writeHead(404).end('Page unavailable.');

    const headers = {
      'Content-Type': types[extname(file)] ?? 'application/octet-stream',
      'Content-Length': info.size,
      'Accept-Ranges': 'bytes'
    };
    let range;
    if (request.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range);
      if (!match || (!match[1] && !match[2])) {
        return response.writeHead(416, {'Content-Range': `bytes */${info.size}`}).end();
      }
      const start = match[1] ? Number(match[1]) : Math.max(0, info.size - Number(match[2]));
      const end = match[1] && match[2] ? Math.min(Number(match[2]), info.size - 1) : info.size - 1;
      if (start > end) return response.writeHead(416, {'Content-Range': `bytes */${info.size}`}).end();
      range = {start, end};
      headers['Content-Length'] = end - start + 1;
      headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
    }
    response.writeHead(range ? 206 : 200, headers);
    if (request.method === 'HEAD') return response.end();
    const stream = createReadStream(file, range);
    response.on('close', () => stream.destroy());
    stream.on('error', () => response.destroy());
    stream.pipe(response);
  } catch {
    response.writeHead(404).end('Page unavailable.');
  }
}).listen(port, '127.0.0.1', () => console.log(`Echoes of Nghệ An • http://127.0.0.1:${port}/`));
