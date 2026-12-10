/**
 * dsh-pocket 全部用户可见文案的唯一来源（client 侧）。
 *
 * 一个语言一个文件，key 集合以 zh.js 为准；日/韩/俄只翻译值，不新增 key。
 * 这里同时供设置页、移动端抽屉、文件守卫与插件市场元数据（tools/gen-locales.mjs）使用。
 * 语言本身跟随 DSH locale，插件不保存独立语言偏好。
 */
import zhCatalog from './zh.js';
import enCatalog from './en.js';
import jaCatalog from './ja.js';
import koCatalog from './ko.js';
import ruCatalog from './ru.js';
import hiCatalog from './hi.js';
import esCatalog from './es.js';
import frCatalog from './fr.js';
import arCatalog from './ar.js';
import bnCatalog from './bn.js';
import ptCatalog from './pt.js';
import urCatalog from './ur.js';
import idCatalog from './id.js';
import deCatalog from './de.js';
import trCatalog from './tr.js';

/** 设置页签命名空间。 */
export const NS = 'pocket';
/** 移动端抽屉/文件守卫命名空间。 */
export const MOBILE_NS = 'pocketMobileNav';

/** 插件完整支持的语言（15 种）；顺序即回退/注册顺序。 */
export const LOCALE_IDS = Object.freeze(['zh', 'en', 'ja', 'ko', 'ru', 'hi', 'es', 'fr', 'ar', 'bn', 'pt', 'ur', 'id', 'de', 'tr']);
/** 缺少对应译文时使用的文案语言。 */
export const FALLBACK_LOCALE = 'zh';
/** 语言自身的名称（用该语言书写），用于设置页选择器。 */
export const LANGUAGE_LABELS = Object.freeze({
  zh: '中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  ru: 'Русский',
  hi: 'हिन्दी',
  es: 'Español',
  fr: 'Français',
  ar: 'العربية',
  bn: 'বাংলা',
  pt: 'Português',
  ur: 'اردو',
  id: 'Bahasa Indonesia',
  de: 'Deutsch',
  tr: 'Türkçe',
});

/** 插件页顶部一键切换用的短标签（中 / EN / 日 / 한 / RU）。 */
export const LANGUAGE_SHORT_LABELS = Object.freeze({
  zh: '中',
  en: 'EN',
  ja: '日',
  ko: '한',
  ru: 'RU',
  hi: 'HI',
  es: 'ES',
  fr: 'FR',
  ar: 'AR',
  bn: 'BN',
  pt: 'PT',
  ur: 'UR',
  id: 'ID',
  de: 'DE',
  tr: 'TR',
});

/** DSH 语言目录外需要插件补注册的语言包（已内置的语言会在运行时跳过）。 */
export const LANGUAGE_PACKS = Object.freeze(
  LOCALE_IDS
    .filter((id) => id !== 'zh' && id !== 'en')
    .map((id) => Object.freeze({ id, label: LANGUAGE_LABELS[id], fallback: 'en' })),
);


/** 全部语言词典：locale -> { pocket, pocketMobileNav, meta }。 */
export const catalogs = Object.freeze({
  zh: zhCatalog,
  en: enCatalog,
  ja: jaCatalog,
  ko: koCatalog,
  ru: ruCatalog,
  hi: hiCatalog,
  es: esCatalog,
  fr: frCatalog,
  ar: arCatalog,
  bn: bnCatalog,
  pt: ptCatalog,
  ur: urCatalog,
  id: idCatalog,
  de: deCatalog,
  tr: trCatalog,
});

/** 设置页词典（扁平 key，便于既有测试与调用点直接读取）。 */
export const zh = zhCatalog.pocket;
export const en = enCatalog.pocket;
export const ja = jaCatalog.pocket;
export const ko = koCatalog.pocket;
export const ru = ruCatalog.pocket;

/** 移动端词典：locale -> 扁平 key。 */
export const pocketMobileNav = Object.freeze(Object.fromEntries(
  LOCALE_IDS.map((id) => [id, catalogs[id].pocketMobileNav]),
));

/** 插件市场标题/简介（locale/*.json 由 tools/gen-locales.mjs 生成）。 */
export const pluginMeta = Object.freeze(Object.fromEntries(
  LOCALE_IDS.map((id) => [id, catalogs[id].meta]),
));

/**
 * 把 DSH 的 locale id（可能带地区后缀）归一到插件支持的语言。
 * @param id DSH 当前 locale，例如 'zh-CN'、'ja'、'pt'。
 * @returns 插件支持的语言 id，未匹配返回 null。
 */
export function normalizeLocale(id) {
  const tag = String(id ?? '').trim().toLowerCase();
  if (!tag) return null;
  if (Object.hasOwn(catalogs, tag)) return tag;
  const primary = tag.split('-')[0];
  return Object.hasOwn(catalogs, primary) ? primary : null;
}

/**
 * 文案回退规则：DSH 当前语言插件有译文就用它，否则用中文。
 * DSH 自带而插件未翻译的语言（es/fr/de/pt）因此显示中文，而不是英文。
 * @param active DSH 当前 locale。
 */
export function resolveCopyLocale(active) {
  return normalizeLocale(active) ?? FALLBACK_LOCALE;
}

/**
 * 取某个命名空间在某语言下的词典。
 * @param active DSH 当前 locale。
 * @param ns 命名空间（NS / MOBILE_NS）。
 */
export function dictionaryOf(active, ns) {
  return catalogs[resolveCopyLocale(active)][ns] ?? catalogs[FALLBACK_LOCALE][ns];
}

/**
 * 翻译一个 key：取值 -> 替换 {占位符}。缺 key 时回显 key，便于发现漏翻。
 * @param active DSH 当前 locale。
 * @param ns 命名空间。
 * @param key 词典 key。
 * @param vars 占位符值。
 */
export function translate(active, ns, key, vars) {
  let text = dictionaryOf(active, ns)[key];
  if (text === undefined) text = key;
  if (vars !== undefined && vars !== null) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.split('{' + name + '}').join(String(value));
    }
  }
  return text;
}

/**
 * 绑定一个随 DSH locale 实时变化的 t()：读取时取当前 active，调用方无需缓存。
 * @param getActive 返回 DSH 当前 locale 的函数。
 * @param ns 命名空间。
 */
export function bindTranslate(getActive, ns) {
  return (key, vars) => translate(getActive(), ns, key, vars);
}

/**
 * 给 DSH locale.register 用的完整词典集合（十五种语言）。
 * @param ns 命名空间。
 */
export function dictionariesFor(ns) {
  return Object.fromEntries(LOCALE_IDS.map((id) => [id, catalogs[id][ns]]));
}
