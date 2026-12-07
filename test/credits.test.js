// Node 侧积分取数：折叠形状、缺值、token→cookie、缓存与失败保留旧快照。
// 取数全部注入（fetch / ofmCaller / launchToken / now），不碰真实网络与宿主。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createCreditsHub, CREDITS_PATH, CREDITS_TTL_MS } from '../lib/credits.mjs';

function response({ json = {}, status = 200, ok = true, setCookies = null, plainHeaders = null } = {}) {
  const headers = plainHeaders ?? {
    get: (name) => (String(name).toLowerCase() === 'set-cookie'
      ? (Array.isArray(setCookies) ? setCookies.join(', ') : setCookies)
      : null),
    getSetCookie: () => (setCookies ? (Array.isArray(setCookies) ? setCookies : [setCookies]) : []),
  };
  return { ok, status, headers, json: async () => json };
}

function fakeReq(url = CREDITS_PATH, method = 'GET') {
  const req = new EventEmitter();
  req.url = url;
  req.method = method;
  return req;
}

function fakeRes() {
  const res = new EventEmitter();
  res.written = '';
  res.code = null;
  res.headers = null;
  res.writeHead = (code, headers) => { res.code = code; res.headers = headers; };
  res.write = (chunk) => { res.written += chunk; return true; };
  res.end = (chunk) => { if (chunk) res.written += chunk; };
  return res;
}

/** 默认：一条来源给积分，其余 404/无账号；豆包给一条。 */
function defaultFetch(extra = {}) {
  return async (url) => {
    const u = new URL(url);
    if (u.pathname === '/') return response({ setCookies: ['dsh-auth-a=v1; Path=/'] });
    if (u.pathname.endsWith('/quota')) return response({ json: { ok: true, available: 88, profile: '/Users/me/豆包 (via x)' } });
    if (u.pathname.includes('workbuddy')) {
      return response({ json: { pool: { accounts: [{ accountName: 'A', credits: 100, expiringSoon: 5, current: true }] } } });
    }
    if (extra[u.pathname] !== undefined) return extra[u.pathname]();
    return response({ status: 404, ok: false });
  };
}

function makeHub(overrides = {}) {
  return createCreditsHub({
    dshPort: 3080,
    launchToken: () => 'launch-tok',
    fetch: defaultFetch(),
    ofmCaller: null,
    now: () => 1000,
    log: { warn() {}, info() {}, log() {} },
    ...overrides,
  });
}

test('文件桥：有快照文件时优先用它，不再逐个读 HTTP 路由', async () => {
  const snapshot = {
    ok: true, at: 1234, totals: { credits: 7 },
    groups: [{ name: 'WorkBuddy', accounts: [] }],
    goQuota: { windows: [
      { key: 'rolling', label: '5 小时', percent: 10, level: 'ok', resetText: '1h 重置' },
      { key: 'weekly', label: '每周', percent: 20, level: 'ok', resetText: '2d 重置' },
      { key: 'monthly', label: '每月', percent: 30, level: 'ok', resetText: '3d 重置' },
    ], monthlyHigh: false },
  };
  const calls = [];
  const hub = makeHub({
    snapshotFile: () => '/tmp/dsh-connect-credits-snapshot.json',
    readFile: (file) => JSON.stringify(snapshot),
    fetch: async (url) => { calls.push(String(url)); return response({ status: 404, ok: false }); },
  });
  const got = await hub.snapshot();
  assert.equal(got.goQuota.windows.length, 3);
  assert.equal(calls.length, 0, '有文件就不该再发 HTTP 请求');
});

test('文件桥：没装插件（文件不存在）时退回 HTTP 取数，不画空态', async () => {
  const calls = [];
  const hub = makeHub({
    snapshotFile: () => '/tmp/missing-snapshot.json',
    readFile: () => { const e = new Error('ENOENT'); e.code = 'ENOENT'; throw e; },
    fetch: async (url) => {
      calls.push(String(url));
      const u = new URL(url);
      if (u.pathname === '/') return response({ setCookies: ['dsh-auth-a=v1; Path=/'] });
      if (u.pathname.includes('workbuddy')) return response({ json: { pool: { accounts: [{ accountName: 'A', credits: 5 }] } } });
      if (u.pathname.includes('quota')) return response({ status: 404, ok: false });
      return response({ status: 404, ok: false });
    },
  });
  const got = await hub.snapshot();
  assert.equal(got.goQuota, undefined, '文件不存在时不补 goQuota 空对象');
  assert.ok(calls.length > 0, '文件不存在时应退回 HTTP 取数');
});
test('文件桥：文件 mtime 变化立刻跳过 120 秒缓存', async () => {
  let mtime = 100;
  let reads = 0;
  const snapshot = (v) => ({ ok: true, at: v, totals: { credits: v }, groups: [],
    goQuota: { windows: [
      { key: 'rolling', label: '5 小时', percent: v, level: 'ok', resetText: '1h 重置' },
      { key: 'weekly', label: '每周', percent: v, level: 'ok', resetText: '2d 重置' },
      { key: 'monthly', label: '每月', percent: v, level: 'ok', resetText: '3d 重置' },
    ], monthlyHigh: false } });
  let current = 1;
  const hub = makeHub({
    snapshotFile: () => '/tmp/snap.json',
    statFile: () => ({ mtimeMs: mtime }),
    readFile: () => { reads++; return JSON.stringify(snapshot(current)); },
    fetch: async () => response({ status: 404, ok: false }),
    ttlMs: 120000,
  });
  const first = await hub.snapshot();
  assert.equal(first.totals.credits, 1);
  current = 2; mtime = 200;
  const second = await hub.snapshot();
  assert.equal(second.totals.credits, 2, '文件变了要立刻重读，不等 TTL');
  assert.equal(reads, 2);
});
test('折叠：三连接器按渠道合并，OFM/豆包各成一组，totals 汇总所有账号', async () => {
  const fetchImpl = async (url) => {
    const u = new URL(url);
    if (u.pathname === '/') return response({ setCookies: ['dsh-auth-a=v1; Path=/'] });
    if (u.pathname.includes('workbuddy')) {
      return response({
        json: u.searchParams.get('region') === 'cn'
          ? { pool: { accounts: [{ accountName: 'A', credits: 100, expiringSoon: 5, current: true }] } }
          : { pool: { accounts: [{ accountName: 'B', credits: 40, current: false }] } },
      });
    }
    if (u.pathname.includes('trae')) {
      return u.searchParams.get('region') === 'cn'
        ? response({ json: { accountName: 'T', credits: { total: 20, expiringSoon: 2 } } })
        : response({ status: 404, ok: false });
    }
    if (u.pathname.includes('qoder')) return response({ status: 404, ok: false });
    if (u.pathname.endsWith('/quota')) return response({ json: { ok: true, available: 88, profile: '/Users/me/豆包 (via x)' } });
    throw new Error(`unexpected path: ${u.pathname}`);
  };
  const ofmCaller = async (method, payload) => {
    if (method === 'provider.status') return { ok: true, value: { statuses: { codearts: { accounts: { total: 1 } } } } };
    if (method === 'credits.balances') {
      assert.equal(payload.provider, 'codearts');
      return { ok: true, value: { accounts: [{ nickname: 'C', balance: { total: 7, packages: [] } }] } };
    }
    throw new Error(`unexpected ofm method: ${method}`);
  };
  const hub = makeHub({ fetch: fetchImpl, ofmCaller });
  const snap = await hub.snapshot();

  assert.equal(snap.ok, true);
  assert.equal(snap.status, 'ready');
  assert.equal(typeof snap.at, 'number');
  assert.deepEqual(snap.groups.map((g) => g.name), ['WorkBuddy', 'Trae', 'CodeArts', '豆包']);
  assert.deepEqual(snap.groups[0].accounts, [
    { name: 'A', credits: 100, expiringSoon: 5, current: true, limit: null, region: 'cn' },
    { name: 'B', credits: 40, expiringSoon: null, current: false, limit: null, region: 'global' },
  ]);
  assert.deepEqual(snap.groups[1].accounts, [
    { name: 'T', credits: 20, expiringSoon: 2, current: true, limit: null, region: 'cn' },
  ]);
  assert.deepEqual(snap.groups[2].accounts, [
    { name: 'C', credits: 7, expiringSoon: null, current: false, limit: null },
  ]);
  assert.deepEqual(snap.groups[3].accounts, [
    { name: '豆包', credits: 88, expiringSoon: null, current: true, limit: null },
  ]);
  assert.deepEqual(snap.totals, { credits: 255, expiringSoon: 7, hasCredits: true, limited: 0 });
});

test('缺值给 null：credits / expiringSoon / limit 不写 0', async () => {
  const fetchImpl = async (url) => {
    const u = new URL(url);
    if (u.pathname === '/') return response({ setCookies: ['dsh-auth-a=v1; Path=/'] });
    if (u.pathname.includes('workbuddy')) {
      return u.searchParams.get('region') === 'cn'
        ? response({
          json: {
            pool: {
              accounts: [
                { accountName: '空', probe: { outcome: 'ok' } },
                { accountName: '限', credits: null, probe: { outcome: 'rate-limited', retryAtMs: 61000, modelId: 'm1' } },
              ],
            },
          },
        })
        : response({ status: 404, ok: false });
    }
    if (u.pathname.endsWith('/quota')) return response({ json: { ok: false, error: 'not-configured' } });
    return response({ status: 404, ok: false });
  };
  const hub = makeHub({ fetch: fetchImpl });
  const snap = await hub.snapshot();

  assert.equal(snap.groups.length, 1, '只有一条来源有账号');
  const [empty, limited] = snap.groups[0].accounts;
  assert.deepEqual(empty, { name: '空', credits: null, expiringSoon: null, current: false, limit: null, region: 'cn' });
  assert.equal(limited.credits, null, 'credits 缺值不能写成 0');
  assert.equal(limited.expiringSoon, null, 'expiringSoon 缺值不能写成 0');
  assert.equal(typeof limited.limit, 'string');
  assert.ok(limited.limit.includes('限流'), `limit 应取 title：${limited.limit}`);
  assert.equal(snap.totals.hasCredits, false, '没有数值积分时 hasCredits 为 false');
  assert.equal(snap.totals.credits, 0, '合计是已知数值之和，缺值不参与累加');
  assert.equal(snap.totals.limited, 1, '有限流账号才计入 limited');
});

test('limit 取 title 文案，冷却已过与无结论给 null', async () => {
  const hub = makeHub({
    fetch: async (url) => {
      const u = new URL(url);
      if (u.pathname === '/') return response({ setCookies: ['dsh-auth-a=v1; Path=/'] });
      if (u.pathname.includes('workbuddy')) {
        return response({
          json: {
            pool: {
              accounts: [
                { accountName: '有 title', probe: { outcome: 'rate-limited', retryAtMs: 61000 } },
                { accountName: '仅 short', probe: { outcome: 'queued', queue: { queueCount: 3 } } },
                { accountName: '冷却已过', probe: { outcome: 'rate-limited', retryAtMs: 500 } },
                { accountName: '无结论', probe: { outcome: 'ok' } },
              ],
            },
          },
        });
      }
      return response({ status: 404, ok: false });
    },
  });
  const snap = await hub.snapshot();
  const [withTitle, shortOnly, expired, none] = snap.groups[0].accounts;
  assert.ok(withTitle.limit.includes('限流') && withTitle.limit.includes('重置'));
  assert.equal(shortOnly.limit, '排队\n队列 3', 'title 优先，完整文案给排队伍长');
  assert.equal(expired.limit, null, '冷却已过不算限流');
  assert.equal(none.limit, null);
});

test('token 换 cookie：多值 Set-Cookie 全带上游，日志不记 token / cookie', async () => {
  const seen = [];
  const logs = [];
  const fetchImpl = async (url, opts) => {
    seen.push({ url, headers: opts?.headers ?? {} });
    const u = new URL(url);
    if (u.pathname === '/') {
      assert.equal(u.searchParams.get('token'), 'launch-tok');
      return response({ setCookies: ['dsh-auth-a=v1; Path=/; HttpOnly', 'dsh-auth-b=v2; Path=/'] });
    }
    if (u.pathname.includes('workbuddy')) throw new Error('synthetic failure');
    return response({ status: 404, ok: false });
  };
  const hub = makeHub({
    fetch: fetchImpl,
    log: { warn: (...a) => logs.push(a.join(' ')), info() {}, log() {} },
  });
  await hub.snapshot();

  assert.equal(seen[0].url, 'http://127.0.0.1:3080/?token=launch-tok');
  assert.ok(seen.length > 1, '换到 cookie 后必须继续请求连接器路由');
  for (const call of seen.slice(1)) {
    assert.equal(call.headers.cookie, 'dsh-auth-a=v1; dsh-auth-b=v2');
  }
  const logText = JSON.stringify(logs);
  assert.ok(!logText.includes('launch-tok'), '日志不能记 token');
  assert.ok(!logText.includes('dsh-auth-a'), '日志不能记 cookie');
});

test('Set-Cookie 兼容裸对象数组与逗号拼接的单条头', async () => {
  for (const headers of [
    { 'set-cookie': ['dsh-auth-a=v1; Path=/', 'dsh-auth-b=v2; Path=/'] },
    { 'set-cookie': 'dsh-auth-a=v1; Path=/, dsh-auth-b=v2; Path=/' },
  ]) {
    const seen = [];
    const hub = makeHub({
      fetch: async (url, opts) => {
        const u = new URL(url);
        if (u.pathname === '/') return response({ plainHeaders: headers });
        seen.push(opts?.headers?.cookie);
        return response({ status: 404, ok: false });
      },
    });
    await hub.snapshot();
    assert.equal(seen[0], 'dsh-auth-a=v1; dsh-auth-b=v2', `解析失败：${JSON.stringify(headers)}`);
  }
});

test('120 秒缓存内不重取，过期后重新取数', async () => {
  let clock = 1000;
  let exchanges = 0;
  const hub = makeHub({
    now: () => clock,
    fetch: async (url) => {
      const u = new URL(url);
      if (u.pathname === '/') { exchanges += 1; return response({ setCookies: ['dsh-auth-a=v1'] }); }
      if (u.pathname.includes('workbuddy')) return response({ json: { pool: { accounts: [{ accountName: 'A', credits: 100 }] } } });
      return response({ status: 404, ok: false });
    },
  });

  await hub.snapshot();
  clock += CREDITS_TTL_MS - 1;
  await hub.snapshot();
  assert.equal(exchanges, 1, 'TTL 内命中缓存');
  clock += 1;
  await hub.snapshot();
  assert.equal(exchanges, 2, 'TTL 到期必须重取');
});

test('失败保留上一轮快照并回 unavailable，不把错误伪装成 0', async () => {
  let clock = 1000;
  let fail = false;
  const hub = makeHub({
    now: () => clock,
    fetch: async (url) => {
      const u = new URL(url);
      if (u.pathname === '/') {
        if (fail) return response({ status: 500, ok: false });
        return response({ setCookies: ['dsh-auth-a=v1'] });
      }
      if (u.pathname.includes('workbuddy')) return response({ json: { pool: { accounts: [{ accountName: 'A', credits: 100 }] } } });
      return response({ status: 404, ok: false });
    },
  });

  const good = await hub.snapshot();
  fail = true;
  clock += CREDITS_TTL_MS;
  const bad = await hub.snapshot();
  assert.equal(bad.ok, false);
  assert.equal(bad.status, 'unavailable');
  assert.ok(bad.error, '失败必须带 error');
  assert.equal(bad.at, good.at, '失败时 at 保留上一轮');
  assert.deepEqual(bad.totals, good.totals, '失败时 totals 保留上一轮');
  assert.deepEqual(bad.groups, good.groups, '失败时 groups 保留上一轮');
});

test('channel-pack 取不到就降级，不抛穿', async () => {
  const hub = makeHub({
    ofmCaller: async () => { throw new Error('channel-pack boom'); },
  });
  const snap = await hub.snapshot();
  assert.equal(snap.status, 'ready');
  assert.deepEqual(snap.groups.map((g) => g.name), ['WorkBuddy', '豆包'], 'OFM 整条降级，其余来源照常出数');
});

test('启动 token 缺失回 unavailable，不发任何连接器请求', async () => {
  let calls = 0;
  const hub = makeHub({
    launchToken: () => '',
    fetch: async () => { calls += 1; return response(); },
  });
  const snap = await hub.snapshot();
  assert.equal(snap.status, 'unavailable');
  assert.equal(snap.groups.length, 0);
  assert.equal(calls, 0);
});

test('handleRequest：GET 回 JSON 快照，其它方法 405', async () => {
  const hub = makeHub();
  const res = fakeRes();
  await hub.handleRequest(fakeReq(`${CREDITS_PATH}?token=PIN12345`), res);
  assert.equal(res.code, 200);
  assert.equal(res.headers['cache-control'], 'no-store');
  const body = JSON.parse(res.written);
  assert.equal(body.status, 'ready');
  assert.equal(Array.isArray(body.groups), true);

  const res405 = fakeRes();
  await hub.handleRequest(fakeReq(CREDITS_PATH, 'POST'), res405);
  assert.equal(res405.code, 405);
});

// ── dsh-opencode-go 三窗口额度：契约钉死，失败静默隐藏 ────────────────
const GO_QUOTA_PATH = '/plugins/dsh-connect-credits/quota';

function goQuotaData() {
  return {
    ok: true,
    windows: [
      { key: 'rolling', label: '5 小时', percent: 12, level: 'ok', resetText: '45m 后重置' },
      { key: 'weekly', label: '每周', percent: 55, level: 'high', resetText: '3d 后重置' },
      { key: 'monthly', label: '每月', percent: 80, level: 'high', resetText: '12 天后重置' },
    ],
    monthlyHigh: true,
  };
}

function hubWithGoQuota(goQuotaFetch, onCall = null) {
  return makeHub({
    fetch: async (url, opts) => {
      const u = new URL(url);
      onCall?.(u.pathname, opts);
      if (u.pathname === '/') return response({ setCookies: ['dsh-auth-a=v1; Path=/'] });
      if (u.pathname === GO_QUOTA_PATH) return goQuotaFetch();
      if (u.pathname.includes('workbuddy')) {
        return response({ json: { pool: { accounts: [{ accountName: 'A', credits: 100, current: true }] } } });
      }
      return response({ status: 404, ok: false });
    },
  });
}

test('goQuota：路由 200 且 windows 三项 → payload.goQuota 按契约深等', async () => {
  const data = goQuotaData();
  const calls = [];
  const hub = hubWithGoQuota(() => response({ json: data }), (pathname, opts) => {
    calls.push({ pathname, cookie: opts?.headers?.cookie });
  });
  const snap = await hub.snapshot();

  assert.equal(snap.status, 'ready');
  assert.deepEqual(snap.goQuota, { windows: data.windows, monthlyHigh: true });
  const call = calls.find((c) => c.pathname === GO_QUOTA_PATH);
  assert.ok(call, 'goQuota 必须走独立路由');
  assert.equal(call.cookie, 'dsh-auth-a=v1', 'goQuota 必须带 exchange 换到的 cookie');
});

test('goQuota：路由失败 / ok:false / 字段不全 → 快照不带 goQuota 字段', async () => {
  const good = goQuotaData();
  const cases = [
    ['路由 500', () => response({ status: 500, ok: false })],
    ['fetch 抛错', () => { throw new Error('boom'); }],
    ['ok:false', () => response({ json: { ...good, ok: false } })],
    ['windows 缺失', () => response({ json: { ok: true, monthlyHigh: true } })],
    ['windows 只有两项', () => response({ json: { ...good, windows: good.windows.slice(0, 2) } })],
    ['key 越界', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], key: 'daily' }] } })],
    ['key 重复', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], key: 'rolling' }] } })],
    ['percent 非数字', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], percent: '80' }] } })],
    ['percent NaN', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], percent: Number.NaN }] } })],
    ['level 越界', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], level: 'warn' }] } })],
    ['label 缺失', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], label: undefined }] } })],
    ['resetText 缺失', () => response({ json: { ...good, windows: [good.windows[0], good.windows[1], { ...good.windows[2], resetText: undefined }] } })],
  ];
  for (const [name, handler] of cases) {
    const snap = await hubWithGoQuota(handler).snapshot();
    assert.equal(snap.status, 'ready', `${name}：goQuota 失败不算 credits 失败`);
    assert.equal(Object.hasOwn(snap, 'goQuota'), false, `${name}：快照不许带 goQuota 字段`);
  }
});

test('goQuota 缺失 monthlyHigh 给 false，不伪造 windows', async () => {
  const data = goQuotaData();
  delete data.monthlyHigh;
  const snap = await hubWithGoQuota(() => response({ json: data })).snapshot();
  assert.deepEqual(snap.goQuota, { windows: data.windows, monthlyHigh: false });
});

test('goQuota 不进入 totals、不影响 groups', async () => {
  const plain = await hubWithGoQuota(() => response({ status: 404, ok: false })).snapshot();
  const withQuota = await hubWithGoQuota(() => response({ json: goQuotaData() })).snapshot();
  assert.deepEqual(withQuota.totals, plain.totals);
  assert.deepEqual(withQuota.groups, plain.groups);
  assert.deepEqual(Object.keys(withQuota.totals), ['credits', 'expiringSoon', 'hasCredits', 'limited']);
  assert.equal(Object.hasOwn(withQuota.totals, 'goQuota'), false);
});
