<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket 图标" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center">中文 | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **配套 App：[dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)，安装包在 [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)。**
>
> **本插件装在电脑的 DSH 桌面端。** 配套 dsh-pocket-app，出门在外也能在手机上接着用同一台电脑的 DSH；会话流、进度查看这类体验甚至还比桌面端更好（如果你也喜欢这种实时 / 详细 / 清晰的会话流风格）。手机扫码一次，电脑上的会话就在手机上实时可见、可直接操作。

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket：手机端会话流与 Agent 进度" width="100%">
</p>

## 功能亮点

- **安卓端**：原生渲染完整的 DSH 会话流式输出；绝大多数工具调用配有专属原生工具卡，而非网页套壳。工作流任务、子代理与目标进度可视化，运行状态一目了然。
- **macOS / Windows 端**：统一管理多台电脑。支持一键分屏并排显示，也可一键自动自适应切分窗口，同时呈现所有进行中的会话。
- **多语言**：设置页与手机端文案跟随 DSH 界面语言，完整提供中文、English、日本語、한국어、Русский、हिन्दी、Español、Français、العربية、বাংলা、Português、اردو、Bahasa Indonesia、Deutsch、Türkçe；首次启动按系统语言自动匹配，未匹配时插件文案回退中文。
- **一键切换原生模式与网页模式。** 同一会话在原生 View 与网页之间随时切换。原生看工具卡与进度，网页看完整页面与扩展能力。
- **不收集任何用户数据。** 本 App 没有埋点、统计或遥测。会话内容、地址簿与访问密码只存在你的手机和电脑上。远程访问只走你配置的局域网、自建中转或 Tailcat 直连。
- **多台机器，一处管理。** 地址簿可添加任意多台电脑。每台电脑独立保存线路、访问密码与工作区列表。切换电脑不用重新扫码，会话、进度与文件入口跟着一起切。

**手机端**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="手机端任务树" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="手机端代码 diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="手机端积分与额度" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="手机端网页模式" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="手机端差异统计" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="手机端网页设计台" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="手机端网页 diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="手机端工作区抽屉" width="180"></td>
</tr>
</table>

**桌面端**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="桌面端多机分屏" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="桌面端会话全览" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="桌面端会话页" width="100%">
</p>

## 它负责什么

装好后重启 `dsh web`，设置页会多出「手机远程 APP」一页。二维码、密码、连接线路、端口和通知都在这一页配置。

- **本机代理**：把 `dsh web` 反代到手机，改写 `Host` 与 `Origin`，让手机拿到电脑上的真实界面。
- **手机远程 APP 设置页**：生成二维码，显示当前地址与密码，开关局域网与公网入口。
- **三条连接线路**：同一个 WiFi 走局域网直连；人在外面走自建中转或 Tailcat 打洞直连。电脑主动出线，不需要公网 IP 或端口转发。
- **认证与限速**：局域网默认要密码，公网永远要密码。公网 PIN 为随机 16 位字母数字，**不会自动轮换**。同一 IP 60 秒失败 5 次锁 60 秒，挡暴力破解。
- **移动端适配**：会话、历史、模型选择、工作区抽屉等原生壳端点，以及页面在窄屏下的样式收口。
- **任务通知**：等你回答、计划评审、待审批、完成、失败五类事件，按类型开关，页面在前台时不重复弹。
- **传输优化**：大响应流式压缩，多条 EventSource 合并成一条 WebSocket，长会话不卡。

## 安装

手机与桌面先装 [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)（安装包在 [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)）；再在电脑的 DSH 桌面端装本插件：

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
| dsh-pocket-plugin（本仓） | DSH 宿主插件：手机远程 APP 设置页、本机代理、认证、三条连接线路、移动端适配 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 自建中转服务端，部署在你自己的服务器上 |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | 积分与界面插件：侧栏积分胶囊与样式收口 |

右栏积分快照由本仓在 Node 侧聚合。dsh-connect-credits 提供三窗口额度路由时，快照带上 `goQuota`；读不到或字段不全时省略该字段，不显示空态或假 0。

## 遇到问题

提 issue 请带复现步骤、系统与 Node 版本、完整报错原文。踩坑清单在 [dsh-pocket-app 仓](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md)。

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)。移动端适配移植自 `dsh-pocket`（MIT 许可），版权声明保留在 `client/mobile/LICENSE.dsh-web-mobile`。
