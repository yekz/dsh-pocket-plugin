// 时间脉络合并模型：把报告、任务里程碑、讨论三类流并到一条倒序轴上。
// 规则照搬 better-sidebar 的 chronicle-model，数据只取插件 /live 已经下发的字段。
// 纯函数，无宿主依赖；App 端（Kotlin / 桌面抽屉）只按这里算好的 entries 画。

export const MINUTE_MS = 60_000;
const MILESTONE_CLUSTER_GAP_MS = 5 * MINUTE_MS;
const HIATUS_GAP_MS = 30 * MINUTE_MS;
const BURST_PAD_MS = 2 * MINUTE_MS;

function atOf(n) { return Number.isFinite(n) && n > 0 ? n : 0; }

function reportWindow(report) {
  const ranges = Array.isArray(report.ranges) ? report.ranges : [];
  const last = ranges.length ? ranges[ranges.length - 1] : null;
  if (Array.isArray(last) && last.length === 2) {
    return { start: atOf(last[0]), end: atOf(last[1]), isBurst: true };
  }
  return { start: atOf(report.start), end: atOf(report.end), isBurst: false };
}

function collectMilestones(trees) {
  const events = [];
  for (const tree of Array.isArray(trees) ? trees : []) {
    if (!tree || typeof tree !== 'object') continue;
    const tasks = Array.isArray(tree.tasks) ? tree.tasks : [];
    const parents = new Set(tasks.filter((t) => t && t.parent).map((t) => t.parent));
    for (const task of tasks) {
      if (!task || task.status === 'retired') continue;
      if (parents.has(task.id)) continue;
      const history = Array.isArray(task.history) ? task.history : [];
      for (const rev of history) {
        const at = atOf(rev?.at);
        if (!at) continue;
        events.push({
          treeId: String(tree.id ?? ''), treeTitle: String(tree.title ?? ''),
          taskId: String(task.id ?? ''), taskTitle: String(rev.title ?? task.title ?? ''),
          status: String(rev.status ?? 'pending'),
          fromProgress: Number.isFinite(rev.previousProgress) ? rev.previousProgress : null,
          toProgress: Number.isFinite(rev.progress) ? rev.progress : 0,
          note: String(rev.note ?? ''), at,
        });
      }
      if (history.length === 0) {
        const at = atOf(task.updatedAt);
        if (at && ['done', 'active', 'blocked', 'paused'].includes(task.status)) {
          events.push({
            treeId: String(tree.id ?? ''), treeTitle: String(tree.title ?? ''),
            taskId: String(task.id ?? ''), taskTitle: String(task.title ?? ''),
            status: String(task.status), fromProgress: null,
            toProgress: task.status === 'done' ? 1 : 0,
            note: String(task.note ?? ''), at,
          });
        }
      }
    }
  }
  return events.sort((a, b) => b.at - a.at);
}

function clusterMilestones(events) {
  if (!events.length) return [];
  const asc = [...events].sort((a, b) => a.at - b.at);
  const clusters = [];
  for (const ev of asc) {
    const cur = clusters[clusters.length - 1];
    if (cur && ev.at - cur[cur.length - 1].at <= MILESTONE_CLUSTER_GAP_MS) cur.push(ev);
    else clusters.push([ev]);
  }
  return clusters.map((cluster, idx) => {
    const byTask = new Map();
    for (const ev of cluster) {
      const key = ev.treeId + ':' + ev.taskId;
      const prev = byTask.get(key);
      if (!prev) byTask.set(key, ev);
      else byTask.set(key, { ...ev, fromProgress: prev.fromProgress ?? ev.fromProgress });
    }
    const merged = Array.from(byTask.values()).sort((a, b) => b.at - a.at);
    const at = cluster[cluster.length - 1].at;
    return { kind: 'milestone', id: 'milestone:' + at + ':' + idx, at, startAt: cluster[0].at, events: merged };
  });
}

function discussionEntries(annotations) {
  return (Array.isArray(annotations) ? annotations : []).map((a) => ({
    kind: 'discussion', id: 'discussion:' + String(a.id ?? ''),
    at: atOf(a.reply?.createdAt) || atOf(a.createdAt),
    annotation: a,
  })).filter((e) => e.at > 0).sort((a, b) => b.at - a.at);
}

export function buildChronicle(view, options = {}) {
  const filter = options.filter ?? 'all';
  const reports = (Array.isArray(view?.reports) ? view.reports : []).map((r) => {
    const win = reportWindow(r);
    return {
      kind: 'report', id: 'report:' + String(r.id ?? ''), at: win.end,
      windowStart: win.start, windowEnd: win.end, isBurstWindow: win.isBurst,
      report: r, gapAfterMs: 0,
    };
  }).sort((a, b) => b.at - a.at);

  const allMilestones = clusterMilestones(view?.trees);
  const uncovered = collectMilestones(view?.trees).filter((ev) => {
    for (const entry of reports) {
      if (entry.report.source === 'no-activity') continue;
      if (ev.at >= entry.windowStart - BURST_PAD_MS && ev.at <= entry.windowEnd + BURST_PAD_MS) return false;
    }
    return true;
  });
  const uncoveredClusters = clusterMilestones(uncovered);
  const discussions = discussionEntries(view?.annotations);

  let raw;
  if (filter === 'reports') raw = reports;
  else if (filter === 'milestones') raw = allMilestones;
  else if (filter === 'discussions') raw = discussions;
  else raw = [...reports, ...uncoveredClusters, ...discussions];
  raw = raw.sort((a, b) => b.at - a.at);

  const entries = raw.map((entry, idx) => {
    const older = raw[idx + 1];
    const start = entry.kind === 'report' ? entry.windowStart : entry.kind === 'milestone' ? entry.startAt : entry.at;
    const gap = older ? Math.max(0, start - older.at) : 0;
    return { ...entry, gapAfterMs: gap >= HIATUS_GAP_MS ? gap : 0 };
  });

  return {
    entries,
    counts: {
      reports: reports.length,
      milestones: allMilestones.length,
      discussions: discussions.length,
      all: reports.length + uncoveredClusters.length + discussions.length,
    },
  };
}
