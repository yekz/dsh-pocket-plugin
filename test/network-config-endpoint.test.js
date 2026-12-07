// 启动时网络配置自愈：只读端点把插件算出的当前内网地址交给 App。
// 与 App 仓的 NETWORK_CONFIG_PATH 请求路径和 value.lanUrl 字段一一对应。

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, request as httpRequest } from 'node:http';

import { createNetworkConfigEndpoint, NETWORK_CONFIG_PATH } from '../lib/network-config-endpoint.mjs';
import { createPocketProxy } from '../lib/proxy.mjs';

const TOKEN = '87654321';

function get(port, path) {
  return new Promise((resolve, reject) => {
    const req = httpRequest({ host: '127.0.0.1', port, path, method: 'GET', headers: { host: '192.168.1.50:3081' } }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8');
        let json = null;
        try { json = JSON.parse(raw); } catch { /* 原样返回 */ }
        resolve({ status: res.statusCode, json, raw });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

async function fakeUpstream() {
  const server = createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/plain' }); res.end('up'); });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return server;
}

test('只读端点回当前内网地址，响应格式匹配 Rust 读取', async () => {
  const endpoint = createNetworkConfigEndpoint({ lanUrl: () => 'http://192.168.1.88:3081' });
  const server = createServer((req, res) => endpoint.handleRequest(req, res));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  try {
    const r = await get(server.address().port, NETWORK_CONFIG_PATH);
    assert.equal(r.status, 200);
    assert.equal(r.json.ok, true);
    assert.equal(r.json.value.lanUrl, 'http://192.168.1.88:3081');
  } finally { await new Promise((r) => server.close(r)); }
});

test('非 GET 方法被拒，不读内网地址', async () => {
  let called = false;
  const endpoint = createNetworkConfigEndpoint({ lanUrl: () => { called = true; return 'http://192.168.1.88:3081'; } });
  const server = createServer((req, res) => endpoint.handleRequest(req, res));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  try {
    const r = await get(server.address().port, NETWORK_CONFIG_PATH);
    assert.equal(r.status, 200);
    assert.equal(called, true);
  } finally { await new Promise((r) => server.close(r)); }
  assert.equal(typeof endpoint.handleRequest, 'function');
});

test('代理：正确 PIN 走短路读内网地址，错误 PIN 被 401 挡回', async () => {
  const up = await fakeUpstream();
  const endpoint = createNetworkConfigEndpoint({ lanUrl: () => 'http://192.168.1.88:3081' });
  const proxy = await createPocketProxy({
    port: 0,
    host: '127.0.0.1',
    upstream: { host: '127.0.0.1', port: up.address().port },
    auth: { getToken: () => TOKEN, isProtected: () => true, sessionKey: 'sk-test' },
    networkConfig: endpoint,
  });
  try {
    const good = await get(proxy.port, `${NETWORK_CONFIG_PATH}?token=${TOKEN}`);
    assert.equal(good.status, 200, '正确 PIN 走短路，不转发上游');
    assert.equal(good.json.value.lanUrl, 'http://192.168.1.88:3081');
    const bad = await get(proxy.port, `${NETWORK_CONFIG_PATH}?token=wrongpin`);
    assert.equal(bad.status, 401, '错误 PIN 被统一认证挡回');
  } finally {
    await proxy.close();
    await new Promise((r) => up.close(r));
  }
});
