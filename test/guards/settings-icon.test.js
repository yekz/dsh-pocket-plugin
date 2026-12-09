// 设置图标守卫：设置菜单条目与设置页页头都必须显示 pocket 的 app 图标，
// 不再用 DSH 默认齿轮或旧螃蟹 logo。
//
// 背景：设置菜单图标来自 settings.section.icon 槽位（registration id 必须等于
// settings.section 的 id）；没注册时宿主回退到默认齿轮。页头图标由页面自身渲染。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const ui = readFileSync(new URL('../../client/index.jsx', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../../client/client.js', import.meta.url), 'utf8');
const iconSvg = readFileSync(new URL('../../icon.svg', import.meta.url), 'utf8');

// app 图标的三色（与 icon.svg 品牌几何 P 一致）。
const BRAND_LIGHT = '#F4F3EE';
const BRAND_DARK = '#121211';
const BRAND_RED = '#D2341F';

test('设置页页头渲染 app 图标，不再用螃蟹 logo', () => {
  assert.doesNotMatch(ui, /crabLogo/, '旧螃蟹 logo 必须移除');
  assert.match(ui, /const AppIcon\s*=/, '要有共享的 app 图标组件');
  assert.ok(ui.includes(BRAND_LIGHT), 'app 图标用品牌浅色底');
  assert.ok(ui.includes(BRAND_DARK), 'app 图标用品牌深色 P');
  assert.ok(ui.includes(BRAND_RED), 'app 图标用品牌红色块');
});

test('设置菜单注册 settings.section.icon，id 与 settings.section 相同', () => {
  const sectionId = /id:\s*'([^']+)',\s*order:\s*1,/.exec(ui)?.[1];
  assert.equal(sectionId, 'pocket', 'settings.section 的 id 是 pocket');
  assert.match(ui, /name:\s*'settings\.section\.icon'/, '注册 settings.section.icon 槽位');
  assert.ok(
    new RegExp("name:\\s*'settings\\.section\\.icon'[\\s\\S]*?id:\\s*'" + sectionId + "'" ).test(ui),
    '图标槽位 id 必须等于 settings.section 的 id',
  );
  assert.match(ui, /name:\s*'settings\.section\.icon'[\s\S]*?AppIcon/, '菜单图标也用 app 图标');
});

test('icon.svg 仍是同一枚品牌几何 P（两处图标的视觉真源）', () => {
  assert.ok(iconSvg.includes(BRAND_LIGHT));
  assert.ok(iconSvg.includes(BRAND_DARK));
  assert.ok(iconSvg.includes(BRAND_RED));
});

test('入库产物 client.js 已包含本次图标改动', () => {
  assert.ok(bundle.includes(BRAND_LIGHT), 'client.js 含品牌浅色');
  assert.ok(bundle.includes(BRAND_DARK), 'client.js 含品牌深色');
  assert.ok(bundle.includes(BRAND_RED), 'client.js 含品牌红色');
  assert.match(bundle, /settings\.section\.icon/, 'client.js 含菜单图标槽位注册');
  assert.doesNotMatch(bundle, /#DA765C/, 'client.js 不再含旧螃蟹色');
});
