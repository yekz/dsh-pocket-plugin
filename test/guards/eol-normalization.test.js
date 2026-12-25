// Windows core.autocrlf=true 会把入库的 LF 生成物检出为 CRLF。
// 生成物守卫必须忽略行尾差异，同时继续拦住真实内容差异。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LOCALE_IDS } from '../../client/i18n/index.js';
import { renderLocaleJson, checkLocaleFiles } from '../../tools/gen-locales.mjs';
import { normalizeEol } from '../../tools/eol.mjs';

test('normalizeEol 把 CRLF 归一成 LF，LF 保持不变', () => {
  assert.equal(normalizeEol('a\r\nb\r\n'), 'a\nb\n');
  assert.equal(normalizeEol(Buffer.from('a\r\nb\r\n')), 'a\nb\n');
  assert.equal(normalizeEol('a\nb\n'), 'a\nb\n');
});

test('checkLocaleFiles 接受 CRLF 检出的生成物，并拦住真实内容差异', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-pocket-eol-'));
  try {
    const localeDir = join(dir, 'locale');
    await mkdir(localeDir);
    for (const id of LOCALE_IDS) {
      await writeFile(join(localeDir, `${id}.json`), renderLocaleJson(id).replace(/\n/g, '\r\n'), 'utf8');
    }
    assert.deepEqual(checkLocaleFiles(dir), [], 'CRLF 行尾不应触发生成物过期');

    const zh = renderLocaleJson('zh').replace('DSH Mobile', 'DSH Changed').replace(/\n/g, '\r\n');
    await writeFile(join(localeDir, 'zh.json'), zh, 'utf8');
    assert.deepEqual(checkLocaleFiles(dir), ['locale/zh.json'], '真实内容差异必须拦截');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
