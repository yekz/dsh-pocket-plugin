# AGENTS.md — dsh-pocket-plugin

## 关联仓

四个仓从同一项目拆出，各自独立发版。跨仓改动先到对应仓核对，不在本仓改别人的代码。

| 仓 | 职责 | 本地路径 | GitHub 页面 |
| --- | --- | --- | --- |
| dsh-pocket-app | 桌面 Tauri 壳 / Android 原生壳 | `E:\projects\dsh-pocket` | https://github.com/yekz/dsh-pocket-app |
| **dsh-pocket-plugin（本仓）** | DSH 宿主插件、设置页、代理 | `E:\projects\dsh-pocket-plugin` | https://github.com/yekz/dsh-pocket-plugin |
| dsh-pocket-relay | 自建中转服务端 | `E:\projects\dsh-pocket-relay` | https://github.com/yekz/dsh-pocket-relay |
| dsh-connect-credits | 积分与界面样式插件 | `E:\projects\dsh-connect-credits` | https://github.com/yekz/dsh-connect-credits |


本仓是 DSH 宿主插件，包名 `dsh-pocket-plugin`。一个包、一个设置页，把本机 dsh web 安全地代理给手机。

## 目录

- `lib/`：宿主侧实现。`lib/index.js` 是 Cordis 插件入口。
- `client/`：浏览器包。`client/client.js` 是入库产物，改 `client/index.jsx` 后必须跑 `node client/build.mjs`。
- `bin/`：独立 CLI。
- `contracts/` 与 `lib/generated/`：契约真源与生成物。生成物禁手改。
- `test/`：只放插件仓自己的测试。读 `app/`、`server/`、`docs/待办.md` 的测试属于其它仓。

## 铁律

1. 先读再写。改动超过两个文件或涉及认证、隧道、构建，先列步骤与验证方式。
2. 测试先红。修 bug 先补会失败的 node:test 用例，再改实现转绿。
3. 生成物禁手改。`lib/generated/contracts.mjs` 与 `client/contracts.generated.js` 由 `npm run gen:contracts` 生成。
4. 不新增免认证入口。CLI 的 `--no-auth` 是显式自担风险开关，不能变成默认值。
5. 包身份三处同步：`package.json.name`、`cordis.patch.yml` 行名、`client/build.mjs` 的 loader id。状态目录 `dsh-pocket` 不随包名改。
6. `npm run check` 全绿才提交。提交前 `git status` 核对，明确路径 add 与 commit。
7. 测试与文档随代码走。本仓测试不得读 App 仓或 relay 仓文件。
8. 改完就收尾：提交 → 推送 → 发版，三步一条龙（见 `## 发布`），不留本地提交、不留远端落后、不留只改了没发的包。只动不进 npm 包的文件时，提交并推送即可。

## 版本

本仓自己管版本，写在 `package.json`。它声明 `dshPocket.minRelay` 与 `dshPocket.minApp`，即对端最低要求。

做了不兼容变更时，改的是对端仓清单里的最低要求，不是自己的版本。

## 发布

每次改动收尾都走同一条流水线：**提交 → 推送 → 发版**。不要停在「本地改了、测试也过了」。

1. **提交**：`npm run check` 全绿，`git status` 核对，明确路径 add 与 commit。
2. **升版本**：`npm version patch --no-git-tag-version`，同时改 `package.json` 与 `package-lock.json`；单独提交 `chore(release): x.y.z`。默认补丁版，minor / major 先问用户。
3. **推送**：`git push origin main`。npm 上有版本、git 上没有，是最难查的一类不一致。
4. **发版**：

```sh
node client/build.mjs
npm run check
npm pack --dry-run
npm publish --access public --registry https://registry.npmjs.org/
```

不进 npm 包的改动（`AGENTS.md`、`test/`、`.github/`，以及 `package.json.files` 未列出的文档）同样提交并推送，但跳过第 2、4 步：包内容没变，不发空版本。

发布令牌在 macOS 登录钥匙串，条目名 `dsh-npm-token`。`~/.npmrc` 已写入 npmjs 的 `_authToken`，正常直接发布即可。
换机器或 `~/.npmrc` 丢了，按下面恢复（令牌不出现在命令历史与日志里）：

```sh
TOKEN=$(security find-generic-password -s 'dsh-npm-token' -w)
printf '//registry.npmjs.org/:_authToken=%s\n' "$TOKEN" >> ~/.npmrc
chmod 600 ~/.npmrc
npm whoami --registry https://registry.npmjs.org/
```

`npm whoami` 返回 `chonghuo`＝凭据有效。本机默认 registry 是 npmmirror，发布必须显式走 npmjs：

> 发版后不核验 npm 传播：`npm publish` 返回成功即视为完成，不要再跑 `npm view`、下载 `dist.tarball` 或反复查版本。npm 的 staged 发布有传播延迟，短时查到旧版本或 tarball 404 属正常；重复 publish 会撞 E409，禁止用重发去「修」延迟。

禁用 `npm adduser` 或把令牌写进命令行参数：前者会覆盖钥匙串里的既有凭据，后者会留在 shell 历史与进程列表。

## License

MITNC-1.0（见 LICENSE，SPDX: LicenseRef-MITNC-1.0）。
