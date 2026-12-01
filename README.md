# BrainAtlas · Атлас мозга

Русскоязычный визуальный прототип интерактивного атласа.

## Локальный запуск

Нужны Node.js 24 LTS, npm и браузер с поддержкой WebGL 2.

```sh
npm ci
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

```sh
npm run typecheck
npm run lint
npm run build
```

Перетаскивание вращает модель, колесо меняет масштаб. Нажатие на модель открывает карточку головного мозга. Каталог ищет по русскому, английскому и латинскому названию. Клавиша Enter в поле поиска выбирает первый результат.

[Источники, ограничения и подключение GLB](docs/PROTOTYPE.md)

## Cloudflare Workers

Сборка для Workers использует статический экспорт Next.js App Router. 3D-сцена, каталог и панель МРТ выполняются в браузере. Next.js создаёт `out/index.html`, `out/404.html` и клиентские ресурсы в `out/_next/`. Wrangler раздаёт каталог `out/` через Workers Static Assets.

### Локальная проверка

```sh
npm ci
npm run lint
npm run typecheck
npm run build:cloudflare
npm run preview:cloudflare
```

Откройте [http://localhost:8787](http://localhost:8787). Для разовой проверки пакета без запуска сервера выполните `npm run deploy:cloudflare -- --dry-run` после сборки.

### Настройки Workers Builds

В **Workers & Pages → нужный Worker → Settings → Build** задайте следующие значения.

| Настройка | Значение |
| --- | --- |
| Git-репозиторий | `Nyutapan/brainatlas` |
| Production branch | Ветка с этой конфигурацией. Для `main` сначала перенесите изменения в неё. |
| Root directory | Корень репозитория (`/`) |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Build variable | `NODE_VERSION=24` |

Имя существующего Worker должно совпадать с полем `name` в `wrangler.jsonc`. Конфигурация предполагает имя `brainatlas`. Если имя в панели другое, укажите его в файле. Путь к статическим файлам берётся из `assets.directory`. Если деплой запускается вручную, сначала выполните `npm run build:cloudflare`, затем `npm run deploy:cloudflare`.

Обычные `npm run dev` и `npm run build` продолжают использовать Next.js. Для локального сервера Next.js выполните `npm run build`, затем `npm start`. Если в приложении появятся функции, требующие Next.js-сервера, пересмотрите способ деплоя.
