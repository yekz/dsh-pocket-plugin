// 插件详情页文档守卫：locale/*.json 的 meta.detail 必须指向仓库里真实存在、
// 且会被 npm pack 带走的 Markdown 文件。
//
// 现象：插件页报「插件声明的详细介绍文件无效」，但 npm test 与 npm run check 全绿。
// 根因：meta.detail 声明了 docs/DETAIL.md，文件却没入库、也不在 package.json 的 files 里；
// 宿主 dsh-plugin-detail 的 readPackageDocument 找不到文件，抛 DetailFailure reason=invalid。
// 判据：本用例红＝详情页会报错；绿＝插件页能读到详细介绍。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const pkg = JSON.parse(read('package.json'));

// package.json 的 files 只收目录、文件与一层通配。这里按 npm 的收录语义判断一个相对路径是否入包：
// 命中某个条目的字面前缀或 `<dir>/*.<ext>` 即算入包。
function packed(rel) {
  return (pkg.files ?? []).some((entry) => {
    if (!entry.includes('*')) return rel === entry || rel.startsWith(`${entry}/`);
    const [prefix, suffix] = entry.split('*');
    return rel.startsWith(prefix) && rel.endsWith(suffix) && rel.length > prefix.length + suffix.length;
  });
}

const locales = readdirSync(join(ROOT, 'locale')).filter((name) => name.endsWith('.json'));

test('locale 里的 meta.detail 指向的文件必须存在', () => {
  for (const name of locales) {
    const detail = JSON.parse(read(`locale/${name}`)).meta?.detail;
    if (detail === undefined) continue;
    assert.ok(existsSync(join(ROOT, detail)), `locale/${name} 的 meta.detail 指向 ${detail}，该文件不存在。插件页会报「插件声明的详细介绍文件无效」`);
  }
});

test('locale 里的 meta.detail 指向的文件必须能被 npm pack 带走', () => {
  for (const name of locales) {
    const detail = JSON.parse(read(`locale/${name}`)).meta?.detail;
    if (detail === undefined) continue;
    assert.ok(packed(detail), `locale/${name} 的 meta.detail 指向 ${detail}，但 package.json 的 files 没收录它。装好的用户读不到这份详细介绍`);
  }
});

test('详细介绍里的截图路径必须存在且在包内', () => {
  for (const name of locales) {
    const detail = JSON.parse(read(`locale/${name}`)).meta?.detail;
    if (detail === undefined) continue;
    const body = read(detail);
    const dir = dirname(detail);
    const refs = [...body.matchAll(/src="([^"#?]+)"/g)].map((m) => m[1]).filter((src) => !/^[a-z]+:/i.test(src));
    for (const src of refs) {
      const rel = join(dir, src).split('\\').join('/');
      assert.ok(existsSync(join(ROOT, rel)), `${detail} 引用了 ${src}，该文件不存在`);
      assert.ok(packed(rel), `${detail} 引用了 ${src}，但 package.json 的 files 没收录它`);
    }
  }
});
