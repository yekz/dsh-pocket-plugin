<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="Иконка DSH Pocket" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | Русский | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **Сопутствующее приложение: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), установочные пакеты в [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **Этот плагин ставится в DSH на компьютере.** Вместе с dsh-pocket-app вы можете продолжать работать с DSH того же компьютера с телефона, находясь вдали от него; поток сессий, просмотр прогресса и подобные вещи на телефоне даже удобнее, чем на десктопе (если вам нравится такой живой / подробный / наглядный стиль потока сессий). Отсканируйте QR-код один раз — и сессии компьютера станут видны на телефоне в реальном времени, с возможностью сразу ими управлять.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: сеансы на телефоне и прогресс Agent" width="100%">
</p>

## Возможности

- **Android**: нативная отрисовка полного потокового вывода сессий DSH; для большинства вызовов инструментов есть отдельная нативная карточка инструмента, а не обёртка веб-страницы. Задачи workflow, субагенты и прогресс целей визуализированы — состояние выполнения видно с первого взгляда.
- **macOS / Windows**: единое управление несколькими компьютерами. Разделение экрана в один клик для показа рядом, а также автоматическая подгонка разбиения окна, чтобы одновременно показать все активные сессии.
- **Многоязычность**: тексты страницы настроек и мобильного приложения следуют языку интерфейса DSH; полностью доступны 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch, Türkçe; при первом запуске язык подбирается по системному, а при отсутствии совпадения тексты плагина откатываются к китайскому.
- **Переключение между нативным и веб-режимом в один клик.** Один и тот же сеанс переключается между нативными представлениями и веб-страницей. Карточки инструментов и прогресс удобны в нативном режиме. Полная страница и расширения доступны в веб-режиме.
- **Приложение не собирает данные пользователей.** В нём нет трекинга, аналитики и телеметрии. Сеансы, адресная книга и пароли доступа хранятся только на вашем телефоне и компьютере. Удалённый доступ идёт только через настроенную локальную сеть, ваш собственный ретранслятор или прямое соединение Tailcat.
- **Несколько компьютеров в одном месте.** В адресную книгу можно добавить любое количество компьютеров. Каждый компьютер хранит свои линии, пароль доступа и список рабочих пространств. При переключении не нужно сканировать код повторно. Сеансы, прогресс и входы к файлам переключаются вместе.

**Телефон**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Дерево задач на телефоне" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="diff кода на телефоне" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Кредиты и квота на телефоне" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Веб-режим на телефоне" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Статистика изменений на телефоне" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Доска веб-режима на телефоне" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="diff в веб-режиме на телефоне" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Панель рабочих пространств на телефоне" width="180"></td>
</tr>
</table>

**Десктоп**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Разделение экрана нескольких компьютеров" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Обзор всех сессий на десктопе" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Страница сессии на десктопе" width="100%">
</p>

## Что он делает

После установки перезапустите `dsh web` — в настройках появится страница «Удалённое приложение». QR-коды, пароль, маршруты подключения, порты и уведомления настраиваются на этой странице.

- **Локальный прокси**: обратное проксирование `dsh web` на телефон с подменой `Host` и `Origin`, чтобы телефон получал настоящий интерфейс компьютера.
- **Страница настроек «Удалённое приложение»**: генерирует QR-код, показывает текущий адрес и пароль, включает и выключает вход по локальной сети и из интернета.
- **Три маршрута подключения**: в одной сети Wi-Fi — прямое подключение по локальной сети; вне дома — собственный релей или пробивка NAT через Tailcat. Компьютер сам устанавливает исходящее соединение, публичный IP или проброс портов не нужны.
- **Аутентификация и ограничение частоты**: по локальной сети пароль требуется по умолчанию, из интернета — всегда. Публичный PIN состоит из 16 случайных буквенно-цифровых символов и **не обновляется автоматически**. Пять неудачных попыток за 60 секунд с одного IP блокируют его на 60 секунд — защита от перебора.
- **Мобильная адаптация**: эндпоинты нативной оболочки для сессий, истории, выбора модели и панели рабочих пространств, а также правка стилей страницы на узких экранах.
- **Уведомления о задачах**: пять типов событий — ожидание ответа, проверка плана, ожидание подтверждения, завершение, ошибка — включаются по типу; когда страница на переднем плане, повторного всплытия нет.
- **Оптимизация передачи**: потоковое сжатие больших ответов, несколько EventSource объединяются в один WebSocket, длинные сессии не подвисают.

## Установка

Сначала установите [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) на телефон и компьютер (установочные пакеты в [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)); затем установите этот плагин в DSH на компьютере:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # перезапуск, чтобы изменения вступили в силу
```

Обновление:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

Флаг `-w` в конце команды обходит ограничение pnpm 9 на корень workspace. После установки или обновления обязательно перезапустите `dsh web`: работающий процесс не подхватывает новый код на лету.

## Связанные репозитории

| Репозиторий | За что отвечает |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Десктопная оболочка Tauri и нативная оболочка Android: страница сессии, адресная книга нескольких компьютеров, разделение экрана и уведомления |
| dsh-pocket-plugin (этот репозиторий) | Плагин хоста DSH: страница настроек «Удалённое приложение», локальный прокси, аутентификация, три маршрута подключения, мобильная адаптация |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Серверный релей, разворачиваемый на вашем собственном сервере |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Плагин кредитов и интерфейса: капсула кредитов в боковой панели и правка стилей |

Снимок кредитов в правой колонке агрегируется этим репозиторием на стороне Node. Когда dsh-connect-credits предоставляет маршрут квоты с тремя окнами, снимок несёт `goQuota`; если данные недоступны или поле неполное, поле опускается — пустое состояние или поддельный 0 не показываются.

## Если возникли проблемы

При создании issue приложите шаги воспроизведения, версию системы и Node, а также полный текст ошибки. Список подводных камней — в [репозитории dsh-pocket-app](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## Лицензия

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). Мобильная адаптация портирована из `dsh-pocket` (лицензия MIT), уведомление об авторских правах сохранено в `client/mobile/LICENSE.dsh-web-mobile`.