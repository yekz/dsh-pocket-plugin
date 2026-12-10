// debug 事件环形缓冲：只记键名与 id 候选，端点沿用代理统一鉴权。
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, request as httpRequest } from 'node:http';
import { createHash } from 'node:crypto';

import { createDebugEventsBuffer, DEBUG_EVENTS_PATH, DEBUG_EVENTS_MAX } from '../lib/debug-events.mjs';
import { createPocketProxy } from '../lib/proxy.mjs';

function request(port, path, headers = {}, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = httpRequest({ host: '127.0.0.1', port, path, method, headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function withProxy(run) {
  const up = createServer((req, res) => { res.writeHead(200); res.end('upstream'); });
  await new Promise((r) => up.listen(0, '127.0.0.1', r));
  const TOKEN = 'abcd1234';
  const SK = 'sk-debug';
  const cookieOf = (token) => createHash('sha256').update(`${token}:${SK}`).digest('hex');
  const debugEvents = createDebugEventsBuffer({ now: () => 1000 });
  const proxy = await createPocketProxy({
    port: 0,
    host: '127.0.0.1',
    upstream: { host: '127.0.0.1', port: up.address().port },
    auth: { getToken: () => TOKEN, isProtected: () => true, sessionKey: SK },
    debugEvents,
  });
  try { await run({ port: proxy.port, cookieOf, TOKEN, debugEvents }); }
  finally { await proxy.close(); await new Promise((r) => up.close(r)); }
}

const publicHost = { Host: 'abc.trycloudflare.com', Accept: 'application/json' };
const authed = (cookieOf, TOKEN) => ({ ...publicHost, Cookie: `dsh_pocket_token=${cookieOf(TOKEN)}` });

test('debug 端点：未登录 401，登录后返回只读 JSON，不转发上游', async () => {
  await withProxy(async ({ port, cookieOf, TOKEN }) => {
    const denied = await request(port, DEBUG_EVENTS_PATH, publicHost);
    assert.equal(denied.status, 401, '调试端点不能免鉴权');
    const ok = await request(port, DEBUG_EVENTS_PATH, authed(cookieOf, TOKEN));
    assert.equal(ok.status, 200);
    assert.match(ok.headers['content-type'], /application\/json/);
    assert.equal(JSON.parse(ok.body).items.length, 0);
  });
});

test('debug 端点只读：登录后 POST 也拒绝', async () => {
  await withProxy(async ({ port, cookieOf, TOKEN }) => {
    const res = await request(port, DEBUG_EVENTS_PATH, authed(cookieOf, TOKEN), 'POST');
    assert.equal(res.status, 405);
  });
});

test('记录原始键名与 id 候选，不记正文', async () => {
  await withProxy(async ({ port, cookieOf, TOKEN, debugEvents }) => {
    debugEvents.record({ id: 'sess-1' }, {
      type: 'session/new',
      session: { id: 'sess-1' },
      data: { question: '敏感问题正文', title: '机密标题' },
    });
    const res = await request(port, DEBUG_EVENTS_PATH, authed(cookieOf, TOKEN));
    assert.equal(res.status, 200);
    const body = res.body;
    const data = JSON.parse(body);
    assert.equal(data.items.length, 1);
    assert.equal(data.items[0].type, 'session/new');
    assert.ok(data.items[0].keys.includes('session'));
    assert.ok(data.items[0].nestedKeys.session.includes('id'));
    assert.equal(data.items[0].resolved, 'sess-1');
    assert.ok(data.items[0].candidates.some((c) => c.path === 'rawEvent.session.id'));
    assert.ok(!body.includes('敏感问题正文'), '不得记录事件正文');
    assert.ok(!body.includes('机密标题'), '不得记录标题正文');
  });
});

test('环形缓冲只保留最近若干条', () => {
  const buffer = createDebugEventsBuffer({ max: 3, now: () => 1000 });
  for (let i = 0; i < DEBUG_EVENTS_MAX + 2; i += 1) buffer.record({}, { type: `t${i}`, id: `id-${i}` });
  const data = buffer.list();
  assert.equal(data.total, 3);
  assert.deepEqual(data.items.map((x) => x.resolved), [`id-${DEBUG_EVENTS_MAX - 1}`, `id-${DEBUG_EVENTS_MAX}`, `id-${DEBUG_EVENTS_MAX + 1}`]);
});
