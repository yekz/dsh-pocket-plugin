// 时间脉络数据契约：插件 /live 投影必须下发三类流所需的原始字段。
// 判据：报告保留 id/workMs/ranges/policy/children，任务带 history/updatedAt，顶层带 annotations。

import test from 'node:test';
import assert from 'node:assert/strict';

import { emptyTimeline, summarizeReports, summarizeTimeline } from '../lib/live.mjs';

test('空时间线带齐三类流的空字段，页面不用判空', () => {
  const t = emptyTimeline();
  assert.deepEqual(t.reports, []);
  assert.deepEqual(t.annotations, []);
  assert.deepEqual(t.items, []);
  assert.deepEqual(t.nodes, []);
});

test('报告投影保留分层汇总与有效窗口所需的字段', () => {
  const [r] = summarizeReports([{
    id: 'report-abc', level: 1, start: 1000, end: 9000,
    source: 'model', toolCount: 7, workMs: 6000,
    ranges: [[2000, 4000], [6000, 8000]],
    policy: '[900000,4,4]', children: ['report-x', 'report-y'],
    summary: { progress: ['做完了 X'], uncertainties: ['待定 Y'], userActions: ['请看 Z'] },
  }]);
  assert.equal(r.id, 'report-abc');
  assert.equal(r.workMs, 6000);
  assert.deepEqual(r.ranges, [[2000, 4000], [6000, 8000]]);
  assert.equal(r.policy, '[900000,4,4]');
  assert.deepEqual(r.children, ['report-x', 'report-y']);
  assert.deepEqual(r.uncertainties, ['待定 Y']);
  assert.deepEqual(r.userActions, ['请看 Z']);
});

test('任务投影带 history 与 updatedAt，里程碑可按 5 分钟聚簇', () => {
  const tl = summarizeTimeline({
    activeTreeId: 't1',
    trees: [{ id: 't1', title: '树', tasks: [{
      id: 'a', title: '任务 A', status: 'done', done: [1, 1], parent: null,
      priority: null, note: '', details: '', createdAt: 100, updatedAt: 9000,
      history: [{ at: 5000, title: '任务 A', status: 'active', previousProgress: 0, progress: 0.5, note: '' }],
    }] }],
  });
  assert.equal(tl.items[0].updatedAt, 9000);
  assert.equal(tl.items[0].history[0].at, 5000);
  assert.equal(tl.items[0].history[0].progress, 0.5);
  assert.equal(tl.nodes[0].history[0].previousProgress, 0);
});

test('顶层 annotations 下发，讨论流才能与时间线合并', () => {
  const ann = [{ id: 'note-1', target: { kind: 'report', report: 'report-abc' }, text: '为什么？', createdAt: 1234, reply: null }];
  const tl = summarizeTimeline({ activeTreeId: 't1', trees: [{ id: 't1', title: '树', tasks: [] }], annotations: ann });
  assert.equal(tl.annotations.length, 1);
  assert.equal(tl.annotations[0].id, 'note-1');
  assert.equal(tl.annotations[0].text, '为什么？');
});

test('时间线投影带四种筛选的脉络，App 切筛选不必重取数', () => {
  const tl = summarizeTimeline({
    activeTreeId: 't1',
    trees: [{ id: 't1', title: '树', tasks: [
      { id: 'a', title: 'A', status: 'done', done: [1, 1], parent: null, priority: null, note: '', details: '', createdAt: 0, updatedAt: 900000, history: [{ at: 900000, title: 'A', status: 'done', previousProgress: 0, progress: 1, note: '' }] },
    ] }],
    reports: [{ id: 'r1', level: 0, start: 1000, end: 2000, source: 'model', toolCount: 1, summary: { progress: ['x'], uncertainties: [], userActions: [] } }],
    annotations: [{ id: 'n1', target: { kind: 'report', report: 'r1' }, text: '?', createdAt: 3000, reply: null }],
  });
  assert.ok(tl.chronicle, 'timeline 要带预计算的脉络');
  for (const f of ['all', 'reports', 'milestones', 'discussions']) {
    assert.ok(Array.isArray(tl.chronicle[f].entries), f + ' 要有 entries');
    assert.equal(typeof tl.chronicle[f].counts.all, 'number', f + ' 要有 counts');
  }
  assert.equal(tl.chronicle.all.entries.length, 3);
});
