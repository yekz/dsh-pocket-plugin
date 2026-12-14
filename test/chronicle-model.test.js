// 时间脉络合并模型：三类流按时间合并、5 分钟聚簇、去重、休止分隔。
// 判据对齐 better-sidebar 的 chronicle-model：报告/里程碑/讨论倒序，窗口内里程碑去重，>=30min 标休止。

import test from 'node:test';
import assert from 'node:assert/strict';

import { buildChronicle } from '../lib/chronicle.mjs';

function tree(tasks) { return { id: 't1', title: '树', tasks }; }
function leaf(id, extra = {}) {
  return { id, title: id, status: 'done', done: [1, 1], parent: null, priority: null, note: '', details: '', createdAt: 0, updatedAt: 0, history: [], ...extra };
}

test('三类流按时间倒序合并，里程碑 5 分钟聚簇且同任务去重', () => {
  const view = {
    reports: [{ id: 'r1', level: 0, start: 1000, end: 6000, source: 'model', toolCount: 2, workMs: 5000, ranges: [], children: [], policy: '', progress: ['报告'], uncertainties: [], userActions: [] }],
   trees: [tree([
      leaf('a', { updatedAt: 400000, history: [{ at: 400000, title: 'a', status: 'done', previousProgress: 0.4, progress: 1, note: '' }] }),
      leaf('a', { updatedAt: 420000, history: [{ at: 420000, title: 'a', status: 'done', previousProgress: 0.8, progress: 1, note: '' }] }),
    ])],
  };
  view.annotations = [{ id: 'n1', target: { kind: 'report', report: 'r1' }, text: '讨论', createdAt: 300000, reply: null, outcome: '' }];
  const model = buildChronicle(view, { filter: 'all' });
  assert.deepEqual(model.entries.map((e) => e.kind), ['milestone', 'discussion', 'report']);
  assert.equal(model.counts.all, 3);
  const ms = model.entries.find((e) => e.kind === 'milestone');
  assert.equal(ms.events.length, 1, '同一任务同一簇只留一条');
  assert.equal(ms.events[0].fromProgress, 0.4, '保留最早的 previousProgress');
  assert.equal(ms.events[0].toProgress, 1);
});

test('报告 burst 窗口内的里程碑在全部脉络中剔除，单看任务演进仍保留', () => {
  const view = {
    reports: [{ id: 'r1', level: 0, start: 1000, end: 60000, source: 'model', toolCount: 2, workMs: 5000, ranges: [[20000, 30000]], children: [], policy: '', progress: ['报告'], uncertainties: [], userActions: [] }],
    annotations: [],
    trees: [tree([leaf('a', { updatedAt: 25000, history: [{ at: 25000, title: 'a', status: 'active', previousProgress: 0, progress: 0.5, note: '' }] })])],
  };
  const all = buildChronicle(view, { filter: 'all' });
  assert.equal(all.entries.filter((e) => e.kind === 'milestone').length, 0);
  const milestones = buildChronicle(view, { filter: 'milestones' });
  assert.equal(milestones.entries.length, 1);
});

test('相邻条目间隔 >=30min 标休止，缺口写入 gapAfterMs', () => {
  const view = {
    reports: [{ id: 'r1', level: 0, start: 1000, end: 2000, source: 'model', toolCount: 1, workMs: 1000, ranges: [], children: [], policy: '', progress: ['早'], uncertainties: [], userActions: [] }],
    annotations: [{ id: 'n1', target: { kind: 'report', report: 'r1' }, text: '晚', createdAt: 2000 + 40 * 60000, reply: null, outcome: '' }],
    trees: [],
  };
  const model = buildChronicle(view, { filter: 'reports' });
  assert.equal(model.entries.length, 1, 'reports 筛选只出报告');
  const all = buildChronicle(view, { filter: 'all' });
  assert.ok(all.entries[0].gapAfterMs >= 30 * 60000);
});

test('报告有效窗口优先取 ranges 最后一个 burst', () => {
  const view = {
    reports: [{ id: 'r1', level: 0, start: 1000, end: 90000, source: 'model', toolCount: 1, workMs: 1000, ranges: [[10000, 20000], [50000, 60000]], children: [], policy: '', progress: ['x'], uncertainties: [], userActions: [] }],
    annotations: [], trees: [],
  };
  const [e] = buildChronicle(view, { filter: 'reports' }).entries;
  assert.equal(e.windowStart, 50000);
  assert.equal(e.windowEnd, 60000);
  assert.equal(e.isBurstWindow, true);
});
