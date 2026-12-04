# TV Shows Explorer

## Структура проекта

```text
apps/
  front/          # React, Vite, статика и конфигурации фронтенда
  bff/            # API, тесты и сборка BFF
packages/
  types/          # общие типы запросов и ответов
scripts/          # упаковка, сборка фронтенда на VPS и публикация
deploy/nginx/     # конфигурация раздачи фронтенда и прокси API
```

У каждого приложения свой `package.json`. Корневой пакет объединяет npm workspaces,
общие команды и инструменты проверки. Lockfile, ESLint, Prettier, Git hooks,
`.env` и `.env.example` остаются общими в корне проекта.

## Локальный запуск

Требуется Node.js 24 или выше и npm. Все команды выполняются из корня проекта.

```sh
npm ci
cp .env.example .env
npm run dev
```

`npm ci` устанавливает зависимости всего проекта. `npm run dev` подготавливает
общие типы и запускает фронтенд, BFF и пересборку типов при изменениях.

- Фронтенд: http://localhost:5173.
- BFF: http://127.0.0.1:3001. Vite проксирует туда запросы `/api`.

Для поиска нужен доступ к публичному API TVmaze.

## Настройки окружения

Все обязательные переменные заданы в корневом `.env.example` для локального запуска.
Оба приложения читают корневой `.env`, в том числе при запуске через workspace.

| Переменная        | Локальное значение       | Назначение                          |
| ----------------- | ------------------------ | ----------------------------------- |
| `BFF_PORT`        | `3001`                   | Порт BFF                            |
| `FRONTEND_ORIGIN` | `http://localhost:5173`  | Разрешённый адрес фронтенда (CORS)  |
| `TVMAZE_API_URL`  | `https://api.tvmaze.com` | Адрес публичного API TVmaze для BFF |

Открывайте фронтенд по адресу из `FRONTEND_ORIGIN`. Порт BFF и адрес локального
прокси задаёт `BFF_PORT`. При смене адреса фронтенда обновите `FRONTEND_ORIGIN`.
После изменения `.env` перезапустите приложение. Vite завершает запуск с ошибкой,
если выбранный порт занят.

Фронтенд всегда обращается к `/api` на своём origin. Переменная `API_URL`
больше не используется: локально работает прокси Vite, на VPS Nginx раздаёт
фронтенд и проксирует `/api` в Express.

## Раздельный запуск

Запустите фронтенд и BFF в отдельных терминалах:

```sh
npm run dev:web
```

```sh
npm run dev:bff
```

Обе команды подготавливают общие типы. Для их пересборки при изменениях запустите
в третьем терминале:

```sh
npm run dev --workspace=packages/types
```

Команды приложений также доступны напрямую:

```sh
npm run dev --workspace=apps/front
npm run dev --workspace=apps/bff
```

Перед прямым запуском выполните `npm run build:types`.

## Проверка сборки локально

```sh
npm run build
npm run preview
```

Откройте http://localhost:4173. Preview проксирует `/api` в BFF по `BFF_PORT`.
Для поиска запустите BFF в отдельном терминале:

```sh
npm run dev:bff
```

## Развёртывание фронтенда и BFF на VPS

Общий HTTPS-адрес приложения: `https://192.255.229.133:8443/`.
Nginx слушает публичный порт `8443` и раздаёт `apps/front/dist` текущего релиза.
Запросы `/api/...` передаются в Express, который слушает только `127.0.0.1:3001`.
Браузер использует один IP, протокол и порт для фронтенда и API, поэтому cookie
устанавливается для того же сайта, с которого открыто приложение.

| Процесс | Адрес                         | Назначение                           |
| ------- | ----------------------------- | ------------------------------------ |
| Nginx   | `192.255.229.133:8443`, HTTPS | Фронтенд и публичный вход для `/api` |
| Express | `127.0.0.1:3001`, HTTP        | Только API, доступный через Nginx    |

Workflow `.github/workflows/deploy.yml` больше не публикует GitHub Pages.
Он проверяет код, собирает BFF, упаковывает исходники фронтенда и отправляет
общий архив `app-release.tar.gz` на текущий VPS. **Фронтенд собирается на VPS**:
перед переключением релиза устанавливаются dev-зависимости и запускается Vite.
После сборки остаются runtime-зависимости BFF. Отдельный процесс фронтенда
и Vite preview на сервере не нужны.

Скрипты публикации находятся в общей папке `scripts/`:

- `package-release.sh` создаёт архив с собранным BFF и исходниками фронтенда.
- `publish.sh` передаёт архив по SSH и запускает `deploy.sh` на VPS.
- `build-frontend.sh` собирает фронтенд в распакованном релизе на VPS.
- `deploy.sh` переключает `.deploy/current` после успешной сборки,
  перезапускает `sa-show-explorer-bff` и проверяет API и главную страницу.
  При ошибке после переключения восстанавливается предыдущий общий релиз.
- `check-frontend.sh` проверяет, что Nginx отдаёт `index.html` нового релиза.

На VPS требуются Node.js 24+, npm и доступ к npm registry для сборки,
а также существующие Bash, `tar`, `curl`, `flock`, Nginx и systemd.
Для GitHub Actions сохраняются текущие настройки `VPS_HOST`, `VPS_USER`,
`VPS_PORT`, `VPS_DEPLOY_PATH`, `VPS_SSH_KEY` и `VPS_KNOWN_HOSTS`.
Переменные GitHub `API_URL`, `BASE_PATH` и разрешения Pages не используются.

В существующем `.env` на VPS укажите origin нового адреса:

```dotenv
BFF_PORT=3001
FRONTEND_ORIGIN=https://192.255.229.133:8443
TVMAZE_API_URL=https://api.tvmaze.com
```

Systemd-сервис сохраняет текущие настройки: `WorkingDirectory` указывает на
`VPS_DEPLOY_PATH/.deploy/current/apps/bff`, `ExecStart` запускает
`VPS_DEPLOY_PATH/.deploy/current/apps/bff/dist/index.js`, а `EnvironmentFile`
указывает на `VPS_DEPLOY_PATH/.env`. TLS и порт `8443` остаются в Nginx.

### Однократная настройка Nginx перед первым общим деплоем

Готовый фрагмент находится в
[`deploy/nginx/tvmaze-sa.locations.conf`](deploy/nginx/tvmaze-sa.locations.conf).
В нём указаны текущий путь `/home/firestarter/projects/tvmaze-sa` и порт BFF
`3001`. Если ваша установка отличается, исправьте эти значения.

Скопируйте фрагмент из локального корня проекта на VPS:

```sh
scp deploy/nginx/tvmaze-sa.locations.conf firestarter@192.255.229.133:/tmp/
```

На VPS установите фрагмент и разрешите Nginx проход через родительские каталоги:

```sh
sudo install -m 644 /tmp/tvmaze-sa.locations.conf /etc/nginx/snippets/tvmaze-sa.locations.conf
chmod a+x /home/firestarter /home/firestarter/projects /home/firestarter/projects/tvmaze-sa
```

В существующем HTTPS-блоке `server`, который слушает `8443`, сохраните
`listen`, `server_name`, `ssl_certificate` и `ssl_certificate_key`. Прежние
директивы `root`, `index` и блоки `location` замените подключением фрагмента:

```nginx
include /etc/nginx/snippets/tvmaze-sa.locations.conf;
```

Проверьте конфигурацию и примените её:

```sh
sudo nginx -t
sudo systemctl reload nginx
```

Скрипт деплоя сам разрешает чтение собранной статики и проход через новые
каталоги релизов. Перезапуск Nginx при следующих публикациях не требуется:
он читает фронтенд через ссылку `.deploy/current`.

Публикация выполняется после push в `main` или ручного запуска workflow для
`main`. Проверка фронтенда обращается к локальному Nginx на порту из
`FRONTEND_ORIGIN` и сравнивает полученный HTML с новым `index.html`. В этой
локальной проверке допускается частный TLS-сертификат; внешняя сеть и
HTTP-прокси не используются. GitHub Pages после миграции можно отключить
в настройках репозитория.

Для ручной публикации из корня проекта соберите BFF командой
`npm run build:bff`, создайте архив через `bash scripts/package-release.sh`
и выполните `bash scripts/publish.sh` с теми же переменными SSH, а также
`RUNNER_TEMP` и `GITHUB_SHA`, которые workflow предоставляет автоматически.

## Проверка cookie после деплоя

После публикации фронтенда и BFF откройте HTTPS-версию сайта. В панели
«Проверка cookie» нажмите «Проверить cookie».

Фронтенд выполняет `POST /api/cookie-checks` с `credentials: "include"`.
BFF устанавливает новую cookie `tvmazeCookieCheck` с `HttpOnly`, `Secure`,
`SameSite=None`, путём `/api/cookie-checks` и сроком жизни 5 минут. Следующий
`GET /api/cookie-checks` проверяет, пришло ли именно новое значение обратно.
Старая cookie, созданная вручную, не может дать успешный результат.

- Успех означает, что браузер принял cookie и вернул её в запросе к BFF.
- Если cookie не вернулась, проверьте ограничения сторонних cookies в браузере.
- При ошибке запроса проверьте HTTPS, доступность BFF и CORS в DevTools → Network.

Проверка относится к текущему браузеру и профилю. Для удаления тестовой cookie
нажмите «Удалить cookie». Сервер отправит сброс cookie, а клиент проверит,
что она больше не приходит в запросах. Все запросы проверки выполняются без кеша.
