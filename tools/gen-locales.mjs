// 从 client/i18n 单源生成插件市场元数据 locale/<lang>.json。
// 生成物禁手改：改文案只改 client/i18n/<lang>.js，然后跑 npm run gen:locales。
// DSH 的插件详情页按 locale/<language>.json 读取 meta.title / meta.description / meta.detail。
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALE_IDS, pluginMeta } from '../client/i18n/index.js';
import { normalizeEol } from './eol.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

/**
 * 某个语言的 locale/<id>.json 内容。
 * @param id 语言 id（zh/en/ja/ko/ru）。
 */
export function renderLocaleJson(id) {
  const meta = pluginMeta[id];
  if (meta === undefined) throw new Error(`未知语言：${id}`);
  return `${JSON.stringify({ meta }, null, 2)}\n`;
}

/** 写入全部语言的 locale 文件。 */
export function writeLocaleFiles(rootDir = root) {
  for (const id of LOCALE_IDS) {
    writeFileSync(join(rootDir, 'locale', `${id}.json`), renderLocaleJson(id), 'utf8');
  }
}

/** 校验已入库的 locale 文件与单源一致（CI/测试用）。 */
export function checkLocaleFiles(rootDir = root) {
  const stale = [];
  for (const id of LOCALE_IDS) {
    const file = join(rootDir, 'locale', `${id}.json`);
    let actual = null;
    try { actual = readFileSync(file, 'utf8'); } catch { actual = null; }
    if (normalizeEol(actual) !== normalizeEol(renderLocaleJson(id))) stale.push(`locale/${id}.json`);
  }
  return stale;
}

function isDirectRun() {
  const entry = process.argv[1];
  return entry !== undefined && fileURLToPath(import.meta.url) === entry;
}

if (isDirectRun()) {
  if (process.argv.includes('--check')) {
    const stale = checkLocaleFiles();
    if (stale.length > 0) {
      console.error(`locale 生成物过期：${stale.join(', ')}。请运行 npm run gen:locales`);
      process.exitCode = 1;
    } else {
      console.log(`locale: ${LOCALE_IDS.length} 个文件与单源一致`);
    }
  } else {
    writeLocaleFiles();
    console.log(`locale: 已生成 ${LOCALE_IDS.map((id) => `locale/${id}.json`).join(', ')}`);
  }
}
