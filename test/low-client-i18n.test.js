// L-6：安全退出按钮必须走 i18n 词典，不能硬编码中文。
// 原「退出登录」已升级为「安全退出 · 撤销所有访问凭证」，要求十五种语言齐全、源码不硬编码。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalogs, LOCALE_IDS } from '../client/i18n/index.js';

const src = readFileSync(new URL('../client/index.jsx', import.meta.url), 'utf8');
const KEYS = ['logout', 'securityRevoke', 'securityRevokeIntro', 'securityRevokeTitle', 'securityRevokeBody', 'securityRevokeConfirm', 'securityRevokeDone', 'securityRevokeFail'];

test('pocket 词典：十五种语言都含 logout 与 securityRevoke 相关 key', () => {
  for (const id of LOCALE_IDS) {
    for (const key of KEYS) {
      assert.ok(Object.hasOwn(catalogs[id].pocket, key), `${id} 词典缺少 ${key}`);
    }
  }
});

test('安全退出按钮用 t(securityRevoke)，不再硬编码中文字符串', () => {
  assert.equal(/['"]退出登录['"]/.test(src), false, 'index.jsx 仍有 "退出登录" 字符串字面量');
  assert.match(src, /t\('securityRevoke'\)/, "安全退出按钮应调用 t('securityRevoke')");
  assert.match(src, /POCKET_ENDPOINTS\.securityRevoke/, '安全退出必须走 RPC 端点，不走相对路径 HTTP');
});
