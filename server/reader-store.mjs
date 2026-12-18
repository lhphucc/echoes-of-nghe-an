const root = 'echoes:reader:v1';
const keys = [
  root + ':votes',
  root + ':totals',
  root + ':comments',
  root + ':comment-order',
  root + ':comment-sequence'
];

const script = `
local action, voter, arg, entry = unpack(ARGV)
if action == 'read' then
  local totals = redis.call('HMGET', KEYS[2], 'schools', 'community', 'online')
  local max = arg == '' and '+inf' or '(' .. arg
  local rows = redis.call('ZREVRANGEBYSCORE', KEYS[4], max, '-inf', 'WITHSCORES', 'LIMIT', 0, 9)
  local comments, cursor = {}, nil
  for i = 1, math.min(#rows, 16), 2 do
    comments[#comments + 1] = cjson.decode(redis.call('HGET', KEYS[3], rows[i]))
  end
  if #rows > 16 then cursor = rows[16] end
  return cjson.encode({
    choice = redis.call('HGET', KEYS[1], voter) or cjson.null,
    counts = {tonumber(totals[1]) or 0, tonumber(totals[2]) or 0, tonumber(totals[3]) or 0},
    comments = comments,
    next = cursor,
    commentCount = redis.call('ZCARD', KEYS[4])
  })
end
local previous = action == 'vote' and redis.call('HGET', KEYS[1], voter)
if previous == arg then return 1 end
if action == 'comment' and redis.call('HEXISTS', KEYS[3], arg) == 1 then return 1 end
local function limited(key, cap)
  local n = redis.call('INCR', key)
  if n == 1 then redis.call('EXPIRE', key, 3600) end
  return n > cap
end
if limited(KEYS[6], action == 'comment' and 6 or 24)
   or limited(KEYS[7], action == 'comment' and 36 or 96) then return 0 end
if action == 'vote' then
  if previous then redis.call('HINCRBY', KEYS[2], previous, -1) end
  redis.call('HSET', KEYS[1], voter, arg)
  redis.call('HINCRBY', KEYS[2], arg, 1)
else
  local seq = redis.call('INCR', KEYS[5])
  redis.call('HSET', KEYS[3], arg, entry)
  redis.call('ZADD', KEYS[4], seq, arg)
end
return 1
`;

export function createRedisStore({ url, token }) {
  const endpoint = new URL(url);
  if (endpoint.protocol !== 'https:') throw new Error('Redis requires HTTPS');

  async function execute(action, voter, arg, entry = '', network = '') {
    const limitKeys = [root + ':limit:' + action + ':browser:' + voter, root + ':limit:' + action + ':network:' + network];
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', script, keys.length + limitKeys.length, ...keys, ...limitKeys, action, voter, arg, entry]),
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error('Redis HTTP error ' + response.status);
    const { result, error } = await response.json();
    if (error) throw new Error('Redis command failed');
    return result;
  }

  return {
    async read(voter, cursor) {
      const state = JSON.parse(await execute('read', voter, cursor));
      return {
        ...state,
        choice: state.choice ?? null,
        next: state.next || null,
        comments: Array.isArray(state.comments) ? state.comments : []
      };
    },
    async vote(voter, choice, network) {
      return (await execute('vote', voter, choice, '', network)) === 1;
    },
    async comment(voter, comment, network) {
      return (await execute('comment', voter, comment.id, JSON.stringify(comment), network)) === 1;
    }
  };
}
