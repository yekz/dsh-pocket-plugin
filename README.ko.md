<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket 아이콘" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | 한국어 | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **함께 쓰는 App: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), 설치 파일은 [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)에 있습니다.**
>
> **이 플러그인은 컴퓨터의 DSH 데스크톱 앱에 설치합니다.** 함께 쓰는 dsh-pocket-app이 있으면 밖에 나가서도 같은 컴퓨터의 DSH를 휴대폰으로 이어서 쓸 수 있습니다. 세션 흐름이나 진행 상황 확인 같은 경험은 데스크톱보다 오히려 더 좋습니다(이런 실시간 / 상세 / 명확한 세션 흐름 스타일을 좋아한다면). 휴대폰으로 한 번 스캔하면 컴퓨터의 세션이 휴대폰에 실시간으로 보이고 바로 조작할 수 있습니다.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket：휴대폰 세션과 Agent 진행 상황" width="100%">
</p>

## 주요 기능

- **Android**: DSH 세션의 전체 스트리밍 출력을 네이티브로 렌더링합니다. 대부분의 도구 호출에 전용 네이티브 도구 카드가 붙고, 웹 페이지를 감싼 형태가 아닙니다. 워크플로 작업, 서브에이전트, 목표 진행 상황을 시각화해 실행 상태를 한눈에 볼 수 있습니다.
- **macOS / Windows**: 여러 컴퓨터를 한곳에서 관리합니다. 한 번의 클릭으로 분할 화면을 나란히 띄우거나, 창을 자동으로 나눠 진행 중인 모든 세션을 한 화면에 표시합니다.
- **다국어**: 설정 페이지와 휴대폰 화면 문구는 DSH 인터페이스 언어를 따르며, 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch, Türkçe를 완전히 제공합니다. 첫 실행 시 시스템 언어에 맞춰 자동 선택하고, 맞는 언어가 없으면 플러그인 문구는 중국어(中文)로 대체됩니다.
- **네이티브 모드와 웹 모드 원클릭 전환.** 같은 세션을 네이티브 뷰와 웹 페이지 사이에서 전환합니다. 도구 카드와 진행 상황은 네이티브에서, 전체 페이지와 확장 기능은 웹에서 봅니다.
- **사용자 데이터를 전혀 수집하지 않습니다.** 이 앱에는 추적, 분석, 텔레메트리가 없습니다. 세션, 주소록, 액세스 비밀번호는 휴대폰과 컴퓨터에만 저장됩니다. 원격 액세스는 설정한 LAN, 직접 구축한 릴레이, Tailcat 직접 연결만 사용합니다.
- **여러 컴퓨터를 한 곳에서 관리.** 주소록에 원하는 수만큼 컴퓨터를 추가할 수 있습니다. 각 컴퓨터는 회선, 액세스 비밀번호, 작업 공간 목록을 따로 보관합니다. 컴퓨터를 바꿀 때 다시 스캔할 필요가 없습니다. 세션, 진행 상황, 파일 진입점도 함께 전환됩니다.

**휴대폰**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="휴대폰 작업 트리" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="휴대폰 코드 diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="휴대폰 크레딧과 할당량" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="휴대폰 웹 모드" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="휴대폰 diff 통계" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="휴대폰 웹 모드 디자인 보드" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="휴대폰 웹 모드 diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="휴대폰 작업 공간 드로어" width="180"></td>
</tr>
</table>

**데스크톱**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="데스크톱 여러 기기 분할 화면" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="데스크톱 세션 전체 보기" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="데스크톱 세션 페이지" width="100%">
</p>

## 무엇을 하나요

설치한 뒤 `dsh web`을 다시 시작하면 설정에 「휴대폰 원격 앱」 페이지가 하나 추가됩니다. QR 코드, 비밀번호, 연결 경로, 포트, 알림은 모두 이 페이지에서 설정합니다.

- **로컬 프록시**: `dsh web`을 휴대폰으로 리버스 프록시하고 `Host`와 `Origin`을 다시 써서, 휴대폰이 컴퓨터의 실제 화면을 그대로 받도록 합니다.
- **휴대폰 원격 앱 설정 페이지**: QR 코드를 생성하고 현재 주소와 비밀번호를 표시하며, LAN과 외부 진입점을 켜고 끕니다.
- **세 가지 연결 경로**: 같은 WiFi에서는 LAN 직결, 밖에서는 자체 중계 또는 Tailcat 홀 펀칭 직결. 컴퓨터가 먼저 연결을 열기 때문에 공인 IP나 포트 포워딩이 필요 없습니다.
- **인증과 속도 제한**: LAN은 기본적으로 비밀번호가 필요하고 외부 접속은 항상 비밀번호가 필요합니다. 외부 비밀번호는 무작위로 만든 16자 영문·숫자 PIN이며 **자동으로 교체되지 않습니다**. 같은 IP에서 60초 안에 5번 실패하면 60초 동안 잠급니다. 무차별 대입을 막기 위해서입니다.
- **모바일 레이아웃**: 세션, 기록, 모델 선택, 작업 공간 드로어 등 네이티브 셸 진입점과 좁은 화면에서의 페이지 스타일 정리.
- **작업 알림**: 답변 대기, 계획 검토, 승인 대기, 작업 완료, 작업 실패 다섯 가지 이벤트를 유형별로 켜고 끌 수 있고, 페이지가 포그라운드일 때는 중복으로 띄우지 않습니다.
- **전송 최적화**: 큰 응답은 스트리밍으로 압축하고 여러 EventSource를 하나의 WebSocket으로 합쳐 긴 세션도 끊기지 않습니다.

## 설치

휴대폰과 데스크톱에 먼저 [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)을 설치하고(설치 파일은 [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)), 그다음 컴퓨터의 DSH 데스크톱 앱에 이 플러그인을 설치합니다:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # 재시작 후 적용
```

업그레이드:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

명령 끝의 `-w`는 pnpm 9가 workspace 루트에 거는 제한을 우회합니다. 설치나 업그레이드 후에는 반드시 `dsh web`을 다시 시작해야 하며, 실행 중인 프로세스는 새 코드를 핫 리로드하지 않습니다.

## 관련 저장소

| 저장소 | 담당 |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | 데스크톱 Tauri 셸과 Android 네이티브 셸: 세션 페이지, 여러 컴퓨터 주소록, 분할 화면, 알림 |
| dsh-pocket-plugin(이 저장소) | DSH 호스트 플러그인: 휴대폰 원격 앱 설정 페이지, 로컬 프록시, 인증, 세 가지 연결 경로, 모바일 레이아웃 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 자체 중계 서버, 내 서버에 배포 |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | 크레딧과 인터페이스 플러그인: 사이드바 크레딧 캡슐과 스타일 정리 |

오른쪽 사이드바 크레딧 스냅숏은 이 저장소가 Node 쪽에서 집계합니다. dsh-connect-credits가 3개 창 할당량 라우트를 제공하면 스냅숏에 `goQuota`가 붙습니다. 읽지 못하거나 필드가 빠지면 그 필드는 생략하고, 빈 상태나 가짜 0을 표시하지 않습니다.

## 문제가 생겼다면

이슈를 올릴 때는 재현 절차, 운영체제와 Node 버전, 전체 오류 원문을 함께 적어 주세요. 함정 기록은 [dsh-pocket-app 저장소](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md)에 있습니다.

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). 모바일 레이아웃은 `dsh-pocket`(MIT 라이선스)에서 이식했으며, 저작권 고지는 `client/mobile/LICENSE.dsh-web-mobile`에 남아 있습니다.