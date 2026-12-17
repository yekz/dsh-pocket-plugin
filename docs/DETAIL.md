# DSH Pocket：手机远程 APP

装好后重启 `dsh web`，设置页会多出「手机远程 APP」一页。二维码、密码、连接线路、端口与任务通知都在这一页配置。

手机看到的就是电脑上正在运行的同一个界面：同一条 WebSocket，同一份会话状态。手机不是另一套客户端，本插件只负责把请求安全地送到电脑。

## 它做什么

- **本机代理**：把 `dsh web` 反代给手机，改写 `Host` 与 `Origin`，让手机拿到电脑上的真实界面。
- **设置页**：生成二维码，显示当前地址与密码，开关局域网与公网入口。
- **三条连接线路**：同一个 WiFi 走局域网直连。人在外面走自建中转或 Tailcat 打洞直连。电脑主动出线，不需要公网 IP 或端口转发。
- **认证与限速**：局域网默认要密码，公网永远要密码。同一 IP 60 秒失败 5 次锁 60 秒。
- **移动端适配**：会话、历史、模型选择、工作区抽屉等原生壳端点，以及窄屏样式收口。
- **任务通知**：等你回答、计划评审、待审批、完成、失败五类事件，按类型开关。
- **传输优化**：大响应流式压缩，多条 EventSource 合并成一条 WebSocket，长会话不卡。

## 模型分组积分

积分快照按渠道合并账号，同时给每个账号留 `region`。手机模型弹层的分组尾标按区域取值，不再把渠道合计复制到每个分组。

| 模型分组 | 取数 |
| --- | --- |
| `workbuddy` | 国内池 `workbuddycn` |
| `workbuddy-global` | 国际池 `workbuddyglobal` |
| `trae` / `trae-global` | 国内池 / 国际池（上游 region 是 `ai`） |

快照没有区域字段时，分组回落到旧的同名渠道匹配。分组带区域后缀却读不到对应池时不画积分，不拿渠道合计顶替。

## Orca 调度会话

Orca 走 ACP/CLI 调度：根会话是裸 UUID，不登记到任何工作区的 sessionIds，由独立进程写日志。抽屉快照不把这些会话混进普通工作区或「未分组」：

| 项 | 口径 |
| --- | --- |
| 识别 | 未登记到任何工作区的根会话，日志含 Orca 派工标记；子代理和带父会话的仍隐藏 |
| 分组 | 虚拟工作区 id 为 `__orca_orchestrated__`，标题为「Orca 调度」；普通工作区不再出现这些行 |
| 时间窗口 | 只保留最近 1 小时有活动的会话，按摘要与日志最后事件时间取较新值；超时隐藏且空组不返回 |
| 状态 | 用 `sessionQuery.observeSession` 读日志投影与宿主态，补全 running / waiting / tasks / agents / model / updatedAt；按 `sessionPersistence.stat` 的 revision 缓存，revision 未变不重读 |
| 标题 | 取派工提示最后一个 `=== TASK ===` 块首行，最长 80 个码点；没有任务块时退回非派工标题或「Orca 任务」 |
| 只读 | 行上带 `readOnly: true` 与 `orchestrated: true`；Android 抽屉不画新建加号、不提供归档手势，打开会话后整个输入区禁用 |

观察覆盖所有未登记根会话（旧会话也识别成 Orca 后按窗口隐藏，不会回落普通工作区）；未识别且未超过 1 小时的裸会话继续走原来的「未分组」逻辑，超过 1 小时的未登记根会话直接隐藏。老宿主没有工作区 sessionIds 时保持旧分组行为。

## 端口与状态

| 项 | 值 | 说明 |
| --- | --- | --- |
| 代理端口 | `0.0.0.0:3081` | 被占时顺延到下一个可用端口，设置页显示实际端口 |
| 上游 | `127.0.0.1:3080` | `dsh web` 本体，端口改变时插件跟随 |
| 状态目录 | `$DSH_HOME/dsh-pocket/` | `settings.json`、`token`、`token-lan` |

状态目录不随包名改。包名是 `dsh-pocket-plugin`，目录仍是 `dsh-pocket`，老用户升级后配置与令牌不丢。

## 三条线路怎么选

| 线路 | 前提 | 适用 |
| --- | --- | --- |
| 局域网 | 手机与电脑同一个 WiFi | 家里、办公室，延迟最低 |
| 自建中转 | 部署了 [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 有自己服务器的用户 |
| Tailcat 打洞 | 电脑与手机都能出网 | 没有公网 IP、也不想自建服务 |

三条线路可以同时开。App 只认地址簿里的线路，插件不会把内网地址暴露成免认证入口。

## 任务通知

电脑侧设置页不再放通知开关，任务通知由 DSH Pocket App 统一管理。宿主仍维护本地通知队列，提供两个同源端点（都在代理本地短路，走与页面相同的访问密码，不转发上游）：

- `GET /__dsh-pocket/notify?since=N`：页面轮询用，返回增量 JSON。
- `GET /__dsh-pocket/notify/stream`：App 用的 SSE 长连接，每帧 `data:` 是一条 JSON，字段为 `id` / `seq` / `kind` / `title` / `body` / `url` / `sessionId` / `at`；断线后按 `retry: 3000` 重连。

通知项带 `sessionId`，App 点击通知可直接打开对应会话；`kind` 用于区分完成、失败、等待回答、计划评审与待审批。

## 界面

界面文案跟随 DSH 的语言设置：设置页与手机端都从 `client/i18n/` 这一份单源词典取词，完整提供中文、English、日本語、한국어、Русский、हिन्दी、Español、Français、العربية、বাংলা、Português、اردو、Bahasa Indonesia、Deutsch、Türkçe。首次启动由 DSH 按系统语言自动匹配；插件没有对应译文时回退中文。插件页顶部的「中 / EN / 日 / 한 / RU / HI / ES / FR / AR / BN / PT / UR / ID / DE / TR」一键切换直接写 DSH locale，不另存插件私有偏好。

改文案只改 `client/i18n/<语言>.js`：先加 `zh.js`，再补齐其余 14 种语言，然后跑 `npm run gen:locales` 重新生成 `locale/*.json`（插件市场标题/简介）。占位符 `{name}` 在十五种语言里必须一致。

<p align="center">
  <img src="assets/screenshots/mobile-task-tree.webp" alt="手机端任务树" width="220">
  <img src="assets/screenshots/mobile-diff.webp" alt="手机端差异统计" width="220">
  <img src="assets/screenshots/mobile-unread.webp" alt="手机端会话未读" width="220">
</p>

<p align="center">
  <img src="assets/screenshots/desktop-split-screen.webp" alt="桌面端多机分屏" width="520">
</p>

## 排障判据

| 现象 | 先看 | 判据 |
| --- | --- | --- |
| 设置页没有「手机远程 APP」 | 插件是否加载 | `dsh plugin --json list` 里 `fiberPhase` 为 `active`；为 `null` 表示模块没加载 |
| 代理端口不监听 | 本地仓库依赖 | 仓库用 `link:` 装进 profile 时，宿主从这个目录解析依赖，仓库必须先 `npm install` |
| 打开页面是登录页 | 认证状态 | 局域网首次访问要输密码，公网始终要密码 |

插件仓改代码后，`lib/**` 重启 `dsh web` 生效，`client/**` 要先跑 `node client/build.mjs`。

## 相关仓库

| 仓库 | 负责什么 |
| --- | --- |
| dsh-pocket-plugin（本仓） | DSH 宿主插件：设置页、本机代理、认证、三条线路、移动端适配 |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | 桌面 Tauri 壳与 Android 原生壳 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 自建中转服务端 |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | 积分与界面插件 |
