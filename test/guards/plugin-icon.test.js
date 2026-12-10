// 插件图标守卫：pocket 必须显示品牌几何 P，不得再借用积分插件的蓝色横条。
//
// 回归背景（2026-12-02）：两仓 icon.svg 曾逐字相同，插件管理器里
// dsh-pocket-plugin 与 dsh-connect-credits 显示同一枚蓝色图标。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('icon.svg 是 36×36 的自包含 SVG，并沿用品牌几何 P 的三色', () => {
  const svg = read('icon.svg');
  assert.match(svg, /width="36"\s+height="36"\s+viewBox="0 0 36 36"/, '图标画幅是 36×36');
  assert.match(svg, /#121211/, 'P 字形用品牌深色');
  assert.match(svg, /#D2341F/, '右下角色块用品牌红');
  assert.match(svg, /#F4F3EE/, '圆角底用品牌浅色');
});

test('icon.svg 不再含积分插件的蓝色横条与橙点', () => {
  const svg = read('icon.svg');
  assert.doesNotMatch(svg, /#3F7BD8/, '不应残留积分蓝');
  assert.doesNotMatch(svg, /#6A9BE8/, '不应残留积分蓝');
  assert.doesNotMatch(svg, /#9BBCEF/, '不应残留积分浅蓝');
  assert.doesNotMatch(svg, /#E08635/, '不应残留积分橙点');
});

test('中英文标题只讲手机远程 APP，不再混入积分总览', () => {
  const zh = JSON.parse(read('locale/zh.json')).meta.title;
  const en = JSON.parse(read('locale/en.json')).meta.title;
  assert.doesNotMatch(zh, /积分/, '中文标题不含积分');
  assert.doesNotMatch(en, /credits/i, '英文标题不含 credits');
});

test('manifest 仍导出图标并把它打进包', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.exports['./icon'], './icon.svg', '导出 ./icon');
  assert.ok(pkg.files.includes('icon.svg'), 'files 含 icon.svg');
});
