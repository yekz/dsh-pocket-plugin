<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket 图标" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/l/dsh-pocket-plugin" alt="license"></a>
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.en.md">English</a> | 中文</p>

> **手机和桌面上要装的 App 在 [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) 仓：** 原生客户端、说明、截图与安装包都在那里，先去看清楚再装（[下载最新安装包](https://github.com/yekz/dsh-pocket-app/releases/latest)）。
>
> **本仓是装在电脑上的配套插件。** 它把本机 `dsh web` 安全地代理出去。手机扫一次二维码，看到的就是电脑上正在跑的同一个界面，能实时看，也能直接操作。App 负责在手机和桌面上显示，这个插件负责把电脑上的 DSH 送到位。

## 功能亮点

- **安卓端**：原生渲染完整的 DSH 会话流式输出；绝大多数工具调用配有专属原生工具卡，而非网页套壳。工作流任务、子代理与目标进度可视化，运行状态一目了然。
- **macOS / Windows 端**：统一管理多台电脑。支持一键分屏并排显示，也可一键自动自适应切分窗口，同时呈现所有进行中的会话。

**手机端**

<p align="center">
  <img src="docs/assets/screenshots/mobile-task-tree.webp" alt="手机端任务树" width="240">
  <img src="docs/assets/screenshots/mobile-diff.webp" alt="手机端差异统计" width="240">
  <img src="docs/assets/screenshots/mobile-unread.webp" alt="手机端会话未读状态" width="240">
</p>

<p align="center">
  <img src="docs/assets/screenshots/mobile-theme-colors.webp" alt="手机端主题色" width="240">
  <img src="docs/assets/screenshots/mobile-repo-audit.webp" alt="手机端四仓文档核查" width="240">
  <img src="docs/assets/screenshots/mobile-context-stats.webp" alt="手机端上下文与会话统计" width="240">
</p>

<p align="center">
  <img src="docs/assets/screenshots/mobile-model-picker.webp" alt="手机端模型选择" width="240">
  <img src="docs/assets/screenshots/mobile-workspaces.webp" alt="手机端工作区抽屉" width="240">
</p>

**桌面端**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="桌面端多机分屏" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="桌面端会话全览" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="桌面端会话页" width="100%">
</p>

## 它负责什么

装好后重启 `dsh web`，设置页会多出「手机访问」一页。二维码、密码、连接线路、端口和通知都在这一页配置。

- **本机代理**：把 `dsh web` 反代到手机，改写 `Host` 与 `Origin`，让手机拿到电脑上的真实界面。
- **手机访问设置页**：生成二维码，显示当前地址与密码，开关局域网与公网入口。
- **三条连接线路**：同一个 WiFi 走局域网直连；人在外面走自建中转或 Tailcat 打洞直连。电脑主动出线，不需要公网 IP 或端口转发。
- **认证与限速**：局域网默认要密码，公网永远要密码。同一 IP 60 秒失败 5 次锁 60 秒，挡暴力破解。
- **移动端适配**：会话、历史、模型选择、工作区抽屉等原生壳端点，以及页面在窄屏下的样式收口。
- **任务通知**：等你回答、计划评审、待审批、完成、失败五类事件，按类型开关，页面在前台时不重复弹。
- **传输优化**：大响应流式压缩，多条 EventSource 合并成一条 WebSocket，长会话不卡。

## 安装

手机与桌面先装 [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)（安装包在 [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)）；电脑侧再装本插件：

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # 重启后生效
```

升级：

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

命令末尾的 `-w` 绕开 pnpm 9 对 workspace 根的限制。装完或升级后必须重启 `dsh web`，运行中的进程不会热加载新代码。

## 相关仓库

| 仓库 | 负责什么 |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | 桌面 Tauri 壳与 Android 原生壳：会话页、多电脑地址簿、分屏与通知 |
| dsh-pocket-plugin（本仓） | DSH 宿主插件：手机访问设置页、本机代理、认证、三条连接线路、移动端适配 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 自建中转服务端，部署在你自己的服务器上 |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | 积分与界面插件：侧栏积分胶囊与样式收口 |

右栏积分快照由本仓在 Node 侧聚合。dsh-connect-credits 提供三窗口额度路由时，快照带上 `goQuota`；读不到或字段不全时省略该字段，不显示空态或假 0。

## 遇到问题

提 issue 请带复现步骤、系统与 Node 版本、完整报错原文。踩坑清单在 [dsh-pocket-app 仓](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md)。

## License

[GPL-2.0](./LICENSE)。移动端适配移植自 `dsh-pocket`（MIT 许可），版权声明保留在 `client/mobile/LICENSE.dsh-web-mobile`。
