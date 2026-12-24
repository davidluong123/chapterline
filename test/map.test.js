// Runs against a stand-in AI, so tests cost nothing: npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';

let ai, GET, POST, seen = [], mode = 'ok', dropped = 0;
const sse = (res, o) => res.write(`event: ${o.type}\ndata: ${JSON.stringify(o)}\n\n`);
before(async () => {
  ai = createServer((req, res) => {
    let b = ''; req.on('data', (d) => (b += d)).on('end', () => {
      seen.push({ body: JSON.parse(b), key: req.headers['x-api-key'] || req.headers.authorization?.replace('Bearer ', '') });
      if (mode === 'broke') return res.writeHead(402, { 'content-type': 'application/json' }).end('{"error":{"message":"no credit"}}');
      if (mode === 'down') return res.writeHead(400, { 'content-type': 'application/json' }).end('{"type":"error","error":{"type":"invalid_request_error","message":"secret detail"}}');
      res.writeHead(200, { 'content-type': 'text/event-stream' });
      sse(res, { type: 'message_start', message: { id: 'm', type: 'message', role: 'assistant', model: 'x', content: [], stop_reason: null, usage: { input_tokens: 5, output_tokens: 0 } } });
      sse(res, { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } });
      sse(res, { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: '{"title":"T"' } });
      if (mode === 'hang') return res.on('close', () => dropped++);
      sse(res, { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: '}' } });
      sse(res, { type: 'content_block_stop', index: 0 });
      sse(res, { type: 'message_delta', delta: { stop_reason: mode === 'cut' ? 'max_tokens' : 'end_turn' }, usage: { output_tokens: 5 } });
      sse(res, { type: 'message_stop' }); res.end();
    });
  });
  await new Promise((r) => ai.listen(0, r));
  Object.assign(process.env, { ANTHROPIC_BASE_URL: 'http://localhost:' + ai.address().port, ANTHROPIC_API_KEY: 'test-key', MAPS_PER_PERSON_PER_DAY: '2', MAPS_TOTAL_PER_DAY: '9' });
  ({ GET, POST } = await import('../api/map.js'));
});
after(() => { ai.closeAllConnections(); ai.close(); });

const notes = 'Ohm’s law says V = I × R. '.repeat(10);
const call = (body, ip, h = {}) => POST(new Request('http://site.test/api/map', { method: 'POST', headers: { host: 'site.test', 'x-real-ip': ip, ...h }, body: typeof body === 'string' ? body : JSON.stringify(body) }));
const lines = async (r) => (await r.text()).trim().split('\n').map((l) => JSON.parse(l));

test('streams a finished map and sends notes as data', async () => {
  const l = await lines(await call({ notes, name: 'Circuits', images: ['AAAA', '../bad'] }, '1'));
  assert.equal(l.map((x) => x.t || '').join(''), '{"title":"T"}');
  assert.ok(l.at(-1).done);
  const c = seen.at(-1).body.messages[0].content;
  assert.equal(c.length, 2); assert.match(c[1].text, /<notes>[\s\S]*Ohm/);
});
test('stops one person after their daily limit, others can go on', async () => {
  await lines(await call({ notes }, '2')); await lines(await call({ notes }, '2'));
  const r = await call({ notes }, '2'); assert.equal(r.status, 429); assert.equal((await r.json()).error, 'person_limit');
  assert.equal((await call({ notes }, '3')).status, 200);
});
test('rejects bad, short, huge and cross-site requests without using the AI', async () => {
  const n = seen.length;
  assert.equal((await call('{oops', '4')).status, 400);
  assert.equal((await call('null', '4')).status, 400);
  assert.equal((await call({ notes: 'hi' }, '4')).status, 400);
  assert.equal((await call('x'.repeat(4_300_001), '4')).status, 413);
  assert.equal((await call({ notes }, '4', { origin: 'https://evil.test' })).status, 403);
  assert.equal(seen.length, n);
});
test('reports cut-off answers and failures without leaking details', async () => {
  mode = 'cut'; assert.equal((await lines(await call({ notes }, '5'))).at(-1).error, 'incomplete');
  mode = 'down'; const l = await lines(await call({ notes }, '5'));
  assert.equal(l.at(-1).error, 'ai_failed'); assert.doesNotMatch(JSON.stringify(l), /secret|test-key/);
});
test('stops the AI when the visitor leaves', async () => {
  mode = 'hang'; const rd = (await call({ notes }, '6')).body.getReader();
  await rd.read(); await rd.read(); await rd.cancel(); await new Promise((r) => setTimeout(r, 200));
  assert.equal(dropped, 1); mode = 'ok';
});
test('stops everyone at the total daily limit', async () => {
  let last; for (let i = 0; i < 6; i++) { last = await call({ notes }, 'd' + i); if (last.status === 429) break; await last.text(); }
  assert.equal((await last.json()).error, 'day_limit');
});
test('free Cloudflare AI: streams, sends photos, and explains its limits', async () => {
  let reply = () => {}, got;
  const cf = createServer((req, res) => { let b = ''; req.on('data', (d) => (b += d)).on('end', () => { got = { url: req.url, auth: req.headers.authorization, body: JSON.parse(b) }; reply(res); }); });
  await new Promise((r) => cf.listen(0, r));
  const saved = process.env.ANTHROPIC_API_KEY; delete process.env.ANTHROPIC_API_KEY;
  const ready = async () => (await GET().json()).ready;
  assert.equal(await ready(), false); assert.equal((await call({ notes }, '7')).status, 503);
  Object.assign(process.env, { CLOUDFLARE_ACCOUNT_ID: 'acc', CLOUDFLARE_API_TOKEN: 'cf-secret', CLOUDFLARE_BASE_URL: 'http://localhost:' + cf.address().port, MAPS_TOTAL_PER_DAY: '99', MAPS_PER_PERSON_PER_DAY: '99' });
  assert.equal(await ready(), true);
  const fresh = await import('../api/map.js?free');
  const go = async (b = { notes }) => lines(await fresh.POST(new Request('http://site.test/api/map', { method: 'POST', headers: { host: 'site.test', 'x-real-ip': '7' }, body: JSON.stringify(b) })));
  const stream = (reason) => async (res) => {
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    const all = Buffer.from('data: {"choices":[{"delta":{"content":"V = Ω"}}]}\n\ndata: {"choices":[{"delta":{"content":" ok"},"finish_reason":' + reason + '}]}\n\ndata: {"choices":[],"usage":{"prompt_tokens":3,"completion_tokens":2}}\n\ndata: [DONE]\n\n');
    for (let i = 0; i < all.length; i += 7) { res.write(all.subarray(i, i + 7)); await new Promise((r) => setTimeout(r, 1)); }
    res.end();
  };
  reply = stream('"stop"'); let l = await go({ notes, images: ['AAAA'] });
  assert.equal(l.map((x) => x.t || '').join(''), 'V = Ω ok'); assert.ok(l.at(-1).done);
  assert.equal(got.url, '/accounts/acc/ai/v1/chat/completions'); assert.equal(got.auth, 'Bearer cf-secret');
  assert.equal(got.body.model, '@cf/qwen/qwen3.8-27b'); assert.equal(got.body.reasoning_effort, 'low');
  assert.match(got.body.messages[1].content[0].image_url.url, /^data:image\/jpeg;base64,AAAA$/);
  await go({ notes, known: [{ n: 'Ohm', p: ['V = IR'] }, { n: 'KVL', p: [] }] });
  assert.match(got.body.messages[1].content, /<earlier_chapters>\n1\. Ohm: V = IR\n2\. KVL: \n/); assert.match(got.body.messages[1].content, /is number 3\./);
  reply = stream('"length"'); assert.equal((await go()).at(-1).error, 'incomplete');
  reply = stream('null'); assert.equal((await go()).at(-1).error, 'incomplete');
  const no = (status, code) => (res) => res.writeHead(status).end(JSON.stringify({ errors: [{ code, message: 'secret detail' }] }));
  reply = no(429, 3036); assert.equal((await go()).at(-1).error, 'day_limit');
  reply = no(429, 3040); assert.equal((await go()).at(-1).error, 'busy');
  reply = no(401, 10000); l = await go(); assert.equal(l.at(-1).error, 'ai_failed'); assert.doesNotMatch(JSON.stringify(l), /secret/);
  cf.closeAllConnections(); cf.close(); process.env.ANTHROPIC_API_KEY = saved;
});
