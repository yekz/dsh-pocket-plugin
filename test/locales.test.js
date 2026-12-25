// 设置页/移动端 i18n 词典完整性：zh/en/ja/ko/ru 的 key 集合、占位符、源码引用必须一致。
// 单源在 client/i18n/；locale/*.json 由 tools/gen-locales.mjs 从同一份 meta 生成。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LOCALE_IDS, FALLBACK_LOCALE, LANGUAGE_LABELS, LANGUAGE_PACKS, catalogs,
  zh, en, ja, ko, ru, pocketMobileNav, pluginMeta,
  translate, resolveCopyLocale, normalizeLocale, dictionariesFor, NS, MOBILE_NS,
} from '../client/i18n/index.js';
import { renderLocaleJson } from '../tools/gen-locales.mjs';
import { normalizeEol } from '../tools/eol.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (rel) => readFileSync(join(root, rel), 'utf8');
const byId = catalogs;
const ph = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test('语言清单固定为 15 种，回退中文', () => {
  assert.deepEqual([...LOCALE_IDS], ['zh', 'en', 'ja', 'ko', 'ru', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'ur', 'id', 'de', 'tr']);
  assert.equal(FALLBACK_LOCALE, 'zh');
  assert.deepEqual(Object.keys(LANGUAGE_LABELS), [...LOCALE_IDS]);
  assert.equal(LANGUAGE_LABELS.ko, '한국어');
  assert.equal(LANGUAGE_LABELS.hi, 'हिन्दी');
  assert.equal(LANGUAGE_LABELS.tr, 'Türkçe');
  for (const id of LOCALE_IDS) assert.equal(typeof byId[id].pocket, 'object', `${id} 词典缺失`);
  assert.equal(LANGUAGE_PACKS.length, 13, '除 zh/en 外每种语言都要有语言包');
  for (const pack of LANGUAGE_PACKS) {
    assert.equal(pack.label, LANGUAGE_LABELS[pack.id], `${pack.id} 语言包名称应与 LANGUAGE_LABELS 同源`);
    assert.equal(pack.fallback, 'en', `${pack.id} 语言包回退英文`);
  }
});

test('pocket 与 pocketMobileNav：十五种语言 key 集合完全一致', () => {
  for (const ns of [NS, MOBILE_NS]) {
    const base = Object.keys(catalogs.zh[ns]).sort();
    assert.ok(base.length >= (ns === NS ? 40 : 5), `${ns} key 数异常（${base.length}）`);
    for (const id of LOCALE_IDS) {
      assert.deepEqual(Object.keys(catalogs[id][ns]).sort(), base, `${id} 的 ${ns} key 与 zh 不一致`);
    }
  }
  assert.equal(NS, 'pocket');
  assert.equal(MOBILE_NS, 'pocketMobileNav');
  assert.equal(zh.section, '手机远程 APP');
  assert.equal(en.section, 'Phone remote app');
});

test('占位符 {placeholder} 在十五种语言中一致', () => {
  for (const ns of [NS, MOBILE_NS]) {
    for (const key of Object.keys(catalogs.zh[ns])) {
      const expected = ph(catalogs.zh[ns][key]);
      for (const id of LOCALE_IDS) {
        assert.deepEqual(ph(catalogs[id][ns][key]), expected, `${id}/${ns}/${key} 占位符不一致`);
      }
    }
  }
});

test('译文非空，且不含零宽空格或 BOM', () => {
  for (const id of LOCALE_IDS) {
    for (const ns of [NS, MOBILE_NS]) {
      for (const [key, value] of Object.entries(catalogs[id][ns])) {
        assert.equal(typeof value, 'string', `${id}/${ns}/${key} 必须是字符串`);
        assert.ok(value.trim().length > 0, `${id}/${ns}/${key} 不能为空`);
        assert.ok(!/[\u200b\ufeff]/.test(value), `${id}/${ns}/${key} 含零宽字符/BOM`);
      }
    }
  }
});

test('源码引用的 key 都在词典中（设置页 + 移动端 + 语言切换）', () => {
  const files = [
    'client/index.jsx',
    'client/mobile/mobile-apply.tsx',
    'client/mobile/fileGuard.ts',
    'client/mobile/MobileDrawerFooter.tsx',
    'client/mobile/MobileNavOverlay.tsx',
    'client/mobile/MobileNavToggle.tsx',
  ];
  const used = new Set();
  for (const file of files) {
    const src = read(file);
    for (const m of src.matchAll(/\bt\('([^']+)'\)/g)) used.add(m[1]);
    for (const m of src.matchAll(/\bnavT\('([^']+)'\)/g)) used.add(m[1]);
    for (const m of src.matchAll(/fmt\(t,\s*'([^']+)'/g)) used.add(m[1]);
  }
  const missing = [...used].filter((key) => !Object.hasOwn(zh, key) && !Object.hasOwn(pocketMobileNav.zh, key));
  assert.deepEqual(missing, [], '源码引用了词典中不存在的 key');
});

test('DSH 未支持的语言回退中文，地区后缀归一', () => {
  assert.equal(resolveCopyLocale('it'), 'zh');
  assert.equal(resolveCopyLocale('nl-NL'), 'zh');
  assert.equal(resolveCopyLocale('th'), 'zh');
  assert.equal(resolveCopyLocale('es-MX'), 'es');
  assert.equal(resolveCopyLocale('fr-CA'), 'fr');
  assert.equal(resolveCopyLocale('pt-BR'), 'pt');
  assert.equal(resolveCopyLocale('ar-EG'), 'ar');
  assert.equal(resolveCopyLocale('bn-BD'), 'bn');
  assert.equal(resolveCopyLocale('ur-PK'), 'ur');
  assert.equal(resolveCopyLocale('id-ID'), 'id');
  assert.equal(resolveCopyLocale('de-AT'), 'de');
  assert.equal(resolveCopyLocale('tr-TR'), 'tr');
  assert.equal(resolveCopyLocale('ja-JP'), 'ja');
  assert.equal(resolveCopyLocale('ko-KR'), 'ko');
  assert.equal(resolveCopyLocale('ru'), 'ru');
  assert.equal(normalizeLocale('it'), null);
  assert.equal(translate('it', NS, 'section'), zh.section);
  assert.equal(translate('es', NS, 'section'), catalogs.es.pocket.section);
  assert.equal(translate('ja', NS, 'section'), ja.section);
  assert.equal(translate('ko', MOBILE_NS, 'copy'), pocketMobileNav.ko.copy);
  assert.equal(translate('ru', NS, 'updateTo', { ver: '9.9.9' }), ru.updateTo.replace('{ver}', '9.9.9'));
  assert.equal(translate('zh', NS, 'missing-key'), 'missing-key');
});

test('注册给 DSH 的词典每个命名空间都覆盖十五种语言', () => {
  for (const ns of [NS, MOBILE_NS]) {
    const dicts = dictionariesFor(ns);
    assert.deepEqual(Object.keys(dicts), [...LOCALE_IDS]);
    for (const id of LOCALE_IDS) assert.equal(dicts[id], catalogs[id][ns]);
  }
  assert.equal(pocketMobileNav.ko.copy, '복사');
});

test('locale/*.json 由单源 meta 生成，十五种语言齐全且无多余文件', () => {
  const files = readdirSync(join(root, 'locale')).filter((name) => name.endsWith('.json')).sort();
  assert.deepEqual(files, LOCALE_IDS.map((id) => `${id}.json`).sort());
  for (const id of LOCALE_IDS) {
    const actual = read(`locale/${id}.json`);
    assert.equal(normalizeEol(actual), normalizeEol(renderLocaleJson(id)), `locale/${id}.json 与 client/i18n 单源不一致，请跑 npm run gen:locales`);
    assert.deepEqual(JSON.parse(actual).meta, pluginMeta[id]);
    assert.ok(existsSync(join(root, pluginMeta[id].detail)), `${id} 的 meta.detail 指向的文件不存在`);
  }
});
