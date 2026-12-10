// i18n 单源守卫：所有用户可见文案只能来自 client/i18n，语言只跟随 DSH locale。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALE_IDS, LANGUAGE_PACKS, LANGUAGE_SHORT_LABELS } from '../../client/i18n/index.js';

const root = fileURLToPath(new URL('../..', import.meta.url));
const read = (rel) => readFileSync(join(root, rel), 'utf8');
const ui = read('client/index.jsx');
const mobileApply = read('client/mobile/mobile-apply.tsx');
const guard = read('client/mobile/fileGuard.ts');

function clientSources(dir = join(root, 'client'), out = []) {
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) {
      if (name !== 'i18n') clientSources(abs, out);
    } else if (/\.(js|jsx|ts|tsx)$/.test(name) && name !== 'client.js') {
      out.push(abs);
    }
  }
  return out;
}

test('旧的双词典文件已删除，文案只收口在 client/i18n', () => {
  assert.equal(existsSync(join(root, 'client/pocket-locales.js')), false, 'client/pocket-locales.js 应删除');
  assert.equal(existsSync(join(root, 'client/mobile/locales.ts')), false, 'client/mobile/locales.ts 应删除');
  assert.equal(existsSync(join(root, 'client/i18n/index.js')), true);
  for (const id of LOCALE_IDS) {
    assert.equal(existsSync(join(root, `client/i18n/${id}.js`)), true, `缺少 client/i18n/${id}.js`);
  }
});

test('client/i18n 之外不再出现词条定义', () => {
  const needles = ["'section': '手机远程 APP'", "'open': '打开目录'", "'guardMessage':"];
  for (const file of clientSources()) {
    const src = readFileSync(file, 'utf8');
    for (const needle of needles) {
      assert.equal(src.includes(needle), false, `${file} 仍有重复词条：${needle}`);
    }
  }
});

test('设置页与移动端都从同一 i18n 单源取文案', () => {
  assert.match(ui, /from '\.\/i18n\/index\.js'/, 'index.jsx 必须从 i18n 单源导入');
  assert.match(mobileApply, /from '\.\.\/i18n\/index\.js'/, 'mobile-apply 必须从 i18n 单源导入');
  assert.doesNotMatch(mobileApply, /ctx\.locale\.register/, '移动端不得再单独注册词典');
});

test('插件跟随 DSH locale：注册十五语词典并补齐 DSH 缺失语言包', () => {
  assert.match(ui, /bindTranslate\(\(\) => ctx\.locale\.getLocale\(\)\.active/, 't() 必须读取 DSH 当前 locale');
  assert.match(ui, /ctx\.locale\.register\(POCKET_NS, dictionariesFor\(POCKET_NS\)\)/, '设置页词典注册');
  assert.match(ui, /ctx\.locale\.register\(MOBILE_NS, dictionariesFor\(MOBILE_NS\)\)/, '移动端词典注册');
  assert.equal(LANGUAGE_PACKS.length, 13, '除 zh/en 外的语言都要有语言包定义');
  assert.deepEqual(LANGUAGE_PACKS.find((item) => item.id === 'ko'), { id: 'ko', label: '한국어', fallback: 'en' });
  assert.deepEqual(LANGUAGE_PACKS.find((item) => item.id === 'hi'), { id: 'hi', label: 'हिन्दी', fallback: 'en' });
  assert.match(ui, /ctx\.locale\.addLanguage\(item\)/, '缺失语言由插件补注册');
  assert.match(ui, /existing\.has\(item\.id\)/, '重复注册前必须检查已有语言');
});

test('插件页顶部有 15 种语言一键切换，直接写 DSH locale', () => {
  assert.deepEqual([...LOCALE_IDS], ['zh', 'en', 'ja', 'ko', 'ru', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'ur', 'id', 'de', 'tr']);
  assert.equal(Object.keys(LANGUAGE_SHORT_LABELS).length, 15);
  assert.deepEqual(LANGUAGE_SHORT_LABELS, { zh: '中', en: 'EN', ja: '日', ko: '한', ru: 'RU', hi: 'HI', es: 'ES', fr: 'FR', ar: 'AR', bn: 'BN', pt: 'PT', ur: 'UR', id: 'ID', de: 'DE', tr: 'TR' });
  assert.match(ui, /className: 'pocket-set-langs'/, '页头要有语言切换组');
  assert.match(ui, /LOCALE_IDS\.flatMap/, '切换项来自插件完整支持的语言');
  assert.match(ui, /LANGUAGE_SHORT_LABELS\[id\]/, '按钮显示短标签');
  assert.match(ui, /LANGUAGE_LABELS\[id\]/, '完整语言名用于 aria-label/title');
  assert.match(ui, /const activeCopyLocale = normalizeLocale\(localeSnapshot\.active\)/, '高亮项按 DSH 当前语言归一');
  assert.match(ui, /'data-active': activeCopyLocale === id/, '当前语言要标 data-active');
  assert.match(ui, /onClick: \(\) => locale\.setLocale\(id\)/, '点击必须调用 DSH setLocale');
  assert.match(ui, /className: 'pocket-set-topbar'/, '语言切换要单独成一栏');
  assert.match(ui, /\.pocket-set-topbar\{[^}]*grid-template-columns:96px/, '语言栏与页头共用 96px 网格');
  const langAt = ui.indexOf('pocket-set-topbar');
  const mastAt = ui.indexOf("className: 'pocket-set-mast'");
  assert.ok(langAt > 0 && mastAt > langAt, '语言栏必须在页头 00 分割线之上');
  assert.doesNotMatch(ui, /localStorage[^\n]*(?:locale|language)/i, '不得把语言偏好写进插件 localStorage');
});

test('用户可见硬编码文案已迁入词典', () => {
  for (const [file, src] of [['client/index.jsx', ui], ['client/mobile/mobile-apply.tsx', mobileApply], ['client/mobile/fileGuard.ts', guard]]) {
    for (const literal of ['正在开启…', '手机上无法直接打开电脑上的文件', '复制失败，请手动选择', '手机上不支持模型设置，请去电脑端修改设置', "'RPC failed'", "'GitHub Issues ↗'", "alt: 'App QR'"]) {
      assert.equal(src.includes(literal), false, `${file} 仍有硬编码文案：${literal}`);
    }
  }
});

test('README 十五个语言版本齐全，且互相可跳转', () => {
  const files = ['README.md', 'README.en.md', 'README.ja.md', 'README.ko.md', 'README.ru.md', 'README.hi.md', 'README.es.md', 'README.fr.md', 'README.ar.md', 'README.bn.md', 'README.pt.md', 'README.ur.md', 'README.id.md', 'README.de.md', 'README.tr.md'];
  for (const file of files) {
    assert.equal(existsSync(join(root, file)), true, `缺少 ${file}`);
    const src = read(file);
    for (const target of files) {
      if (target !== file) assert.ok(src.includes(`href="${target}"`), `${file} 缺少到 ${target} 的语言链接`);
    }
    const badge = '  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">\n';
    assert.equal(src.split(badge).length - 1, 1, `${file} 必须恰好有一枚 i18n 徽章`);
    const licenseAt = src.indexOf('npm/l/dsh-pocket-plugin');
    const badgeAt = src.indexOf('alt="i18n"');
    const findAt = src.indexOf('dshfind.com/api/badge');
    assert.ok(licenseAt > 0 && badgeAt > licenseAt && findAt > badgeAt, `${file} 的 i18n 徽章应在 npm license 与 dshfind 之间`);
  }
});

test('移动端组件由注入的 t 渲染，不再声明框架 locale 座位', () => {
  assert.ok((mobileApply.match(/t: navT/g) ?? []).length >= 3, '三个移动端槽位都要注入随 DSH 变化的 t');
  for (const file of ['client/mobile/MobileDrawerFooter.tsx', 'client/mobile/MobileNavOverlay.tsx', 'client/mobile/MobileNavToggle.tsx']) {
    const src = read(file);
    assert.doesNotMatch(src, /from '\.\/locales\.ts'/, `${file} 仍引用已删除的 locales.ts`);
    assert.match(src, /PropsLocale<'pocketMobileNav'>/, `${file} 命名空间应固定为 pocketMobileNav`);
  }
});
