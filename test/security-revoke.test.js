// 一键安全退出（security revoke）：撤销所有 dsh-pocket 访问凭证。
// 安全事件时点一下就让本机 DSH 不再能被 pocket 的任何通道访问：
// ① 公网/局域网 PIN 轮换（旧 PIN 立即失效）② sessionKey 轮换（所有旧 cookie 失效）
// ③ 公网隧道停 + 清自动恢复 ④ tailcat 白名单清空 ⑤ 中转配置清空。
// 普通设置（端口/通知/地址覆盖）保留。先红后绿。
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

async function withHome(fn) {
  const home = mkdtempSync(join(tmpdir(), 'dshp-revoke-'));
  const prev = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try { return await fn(home); }
  finally {
    if (prev === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = prev;
    rmSync(home, { recursive: true, force: true });
  }
}

test('安全撤销：轮换公网/局域网 PIN、清白名单与中转配置、保留普通设置', () => withHome(async (home) => {
  const s = await import('../lib/settings.mjs');
  const idx = await import('../lib/index.js');
  // 非默认状态
  s.setLanAuthEnabled(false);
  s.setProxyPort(3082);
  s.setLanIpOverride('10.0.0.7');
  s.setRelayUrl('wss://relay.example.test/_relay/connect');
  s.setRelaySecret('k'.repeat(40));
  s.writeTailcatState({ [s.TAILCAT_ENABLED_KEY]: true, [s.TAILCAT_ALLOWED_KEY]: ['nodekey:' + 'a'.repeat(64)] });
  mkdirSync(join(home, 'dsh-pocket'), { recursive: true });
  writeFileSync(join(home, 'dsh-pocket', 'token-lan'), 'oldlan12345678', { mode: 0o600 });
  const oldPub = idx.getAccessToken();
  const oldLan = readFileSync(join(home, 'dsh-pocket', 'token-lan'), 'utf8').trim();

  const result = idx.revokeAllCredentials();

  assert.notEqual(idx.getAccessToken(), oldPub, '公网 PIN 已轮换');
  assert.notEqual(readFileSync(join(home, 'dsh-pocket', 'token-lan'), 'utf8').trim(), oldLan, '局域网 PIN 已轮换');
  assert.notEqual(result.sessionKey, null, '返回新 sessionKey');
  assert.equal(s.tailcatAllowedClients().length, 0, 'tailcat 白名单已清空');
  assert.equal(s.relayUrl(), '', '中转地址已清空');
  assert.equal(s.relaySecret(), '', '中转密钥已清空');
  // 普通设置保留
  assert.equal(s.proxyPort(), 3082, '代理端口保留');
  assert.equal(s.lanIpOverride(), '10.0.0.7', '地址覆盖保留');
}));

test('安全撤销不存在 revokeAllCredentials 导出时先红', async () => {
  const idx = await import('../lib/index.js');
  assert.equal(typeof idx.revokeAllCredentials, 'function', '必须有 revokeAllCredentials 导出');
});
