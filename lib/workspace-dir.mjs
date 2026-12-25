// 工作区主目录解析（单一事实源）。
// DSH 0.4.0-alpha.1 的 workspace 存储 v3 把目录搬进 environments 表，
// Workspace 实体只保留 defaultEnvironmentId；老宿主仍直接给 path。
export function workspaceDirectory(registry, workspace) {
  const environments = registry?.environments;
  const envId = workspace?.defaultEnvironmentId;
  if (typeof envId === 'string' && envId && typeof environments?.mainDirectory === 'function') {
    try {
      const dir = environments.mainDirectory(envId);
      if (typeof dir === 'string' && dir) return dir;
    } catch {
      // 环境表未就绪时退回老字段，不让整次取数失败
    }
  }
  for (const candidate of [workspace?.path, workspace?.cwd, workspace?.root]) {
    if (typeof candidate === 'string' && candidate) return candidate;
  }
  return '';
}
