<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket icon" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | English | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **Companion app: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), installers in [releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **This plugin installs into DSH on your computer.** With dsh-pocket-app you can keep using that same computer's DSH from your phone when you're away — and for sessions, progress viewing and the like the phone experience is even better than the desktop one, if you like this live / detailed / clear session-stream style. Scan a QR code once and the computer's sessions are live on your phone, ready to drive.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Highlights

- **Android**: native rendering of the full DSH streaming session output. Most tool calls get a dedicated native tool card instead of a wrapped web view. Workflow tasks, subagents and goal progress are visualized, so the running state is clear at a glance.
- **macOS / Windows**: manage several computers in one client. Split the view across machines with one click, or auto-tile the window to show every active session at once.
- **Languages**: settings and mobile copy follow the DSH interface language, with Chinese, English, Japanese, Korean, Russian, Hindi, Spanish, French, Arabic, Bengali, Portuguese, Urdu, Indonesian, German and Turkish available. The first launch matches the system language and falls back to Chinese when the plugin has no translation.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Phone**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Mobile task tree" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Mobile diff stats" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Mobile workspace drawer" width="180"></td>
</tr>
</table>

**Desktop**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Desktop split view" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Desktop session overview" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Desktop session page" width="100%">
</p>

## What it does

Install it and restart `dsh web`. A **Phone Access** page appears in Settings. QR codes, passwords, connection routes, ports and notifications are all configured there.

- **Local proxy**: reverse-proxies `dsh web` to your phone, rewriting `Host` and `Origin` so the phone sees the real computer-side UI.
- **Phone Access settings page**: generates QR codes, shows the current address and password, toggles LAN and public entry.
- **Three connection routes**: direct LAN on the same Wi-Fi; self-hosted relay or Tailcat hole punching when away. The computer dials out, so no public IP or port forwarding is needed.
- **Auth and rate limiting**: LAN requires a password by default, and public access always requires a 16-character alphanumeric PIN generated at random. The public PIN is **not auto-rotated**. Five failures in 60 seconds from one IP lock it for 60 seconds.
- **Mobile layout**: native-shell endpoints for sessions, history, model picker and workspace drawer, plus narrow-screen style fixes.
- **Task notifications**: question, plan review, approval, done and failure, each switchable. No duplicate pop when the page is in the foreground.
- **Transport tuning**: streamed compression for large responses, EventSources multiplexed into one WebSocket, so long sessions stay responsive.

## Install

Install the app on your phone and desktop first: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) ([releases](https://github.com/yekz/dsh-pocket-app/releases/latest)). Then install this plugin in DSH on the computer:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # restart to take effect
```

Upgrade:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

The trailing `-w` works around the pnpm 9 workspace-root restriction. Always restart `dsh web` afterwards; a running process does not hot-reload the plugin.

## Related repositories

| Repository | Role |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Desktop Tauri shell and Android native shell: session page, multi-computer address book, split view, notifications |
| dsh-pocket-plugin (this repo) | DSH host plugin: Phone Access settings, local proxy, auth, three routes, mobile layout |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Self-hosted relay server, deployed on your own machine |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Credits and UI plugin: sidebar credits capsule and style fixes |

The right-column credits snapshot is aggregated on the Node side in this repo. When dsh-connect-credits serves the three-window quota route, the snapshot carries `goQuota`. If the route fails or a field is missing, the field is omitted instead of showing an empty state or a fake 0.

## Problems?

When filing an issue, include reproduction steps, your OS and Node version, and the full error text. The pitfall log lives in the [dsh-pocket-app repo](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). The mobile layout is ported from `dsh-pocket` (MIT); its notice is kept in `client/mobile/LICENSE.dsh-web-mobile`.