// 设置页顶部「App 下载 + 设计哲学」区块守卫。
// 先红后绿：实现前该文件必须失败，防止只改词典不改渲染。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../../client/index.jsx', import.meta.url), 'utf8');
const { zh, en } = await import('../../client/pocket-locales.js');

const KEYS = [
  'appDownloadTitle',
  'appDownloadHint',
  'appDownloadRepo',
  'appDownloadRepoUrl',
  'appDownloadCta',
  'appPhilosophyTitle',
  'appPhilosophyNative',
  'appPhilosophyProgress',
  'appPhilosophyMulti',
];

test('zh/en 词典都有 App 下载与设计哲学的全部 key', () => {
  for (const key of KEYS) {
    assert.ok(Object.hasOwn(zh, key), `zh 缺 ${key}`);
    assert.ok(Object.hasOwn(en, key), `en 缺 ${key}`);
  }
});

test('App 仓库主页链接固定为 app 仓 GitHub 主页', () => {
  assert.equal(zh.appDownloadRepoUrl, 'https://github.com/yekz/dsh-pocket-app');
  assert.equal(en.appDownloadRepoUrl, 'https://github.com/yekz/dsh-pocket-app');
});

test('设置页顶部区块渲染下载链接与设计哲学文案', () => {
  for (const key of KEYS) {
    assert.match(ui, new RegExp(`t\\('${key}'\\)`), `${key} 必须在设置页渲染`);
  }
  assert.match(ui, /t\('appDownloadRepoUrl'\)[^)]*\}\s*\)\s*,\s*'↗'|href:\s*t\('appDownloadRepoUrl'\)/, '下载入口必须是可点击的 <a href>');
  assert.match(ui, /target:\s*'_blank'/, '外链必须新标签页打开');
  assert.match(ui, /rel:\s*'noreferrer'/, '外链必须带 noreferrer');
});

test('设置页顶部区块出现在页头之后、更新横幅之前', () => {
  const header = ui.indexOf('// 页头');
  const block = ui.indexOf("t('appDownloadTitle')");
  const banner = ui.indexOf('// 更新横幅');
  assert.ok(header >= 0 && block >= 0 && banner >= 0, '三处锚点都要存在');
  assert.ok(header < block, '下载区块必须在页头之后');
  assert.ok(block < banner, '下载区块必须在更新横幅之前');
});