# ЛР7 — адаптивность, GitHub Pages, PWA и HTTPS

Реализация [задания ЛР7](https://github.com/iu5git/Web/blob/main/README.md#лабораторная-7) и [методических указаний](https://github.com/iu5git/Web/blob/main/tutorials/pwa/PWA.md). Исходники находятся в ветке `adaptability`.

## Два варианта запуска

| Вариант | Данные | Адрес |
|---|---|---|
| GitHub Pages / установленная с него PWA | Только встроенные mock-объекты, без запросов API | https://kostikgrach.github.io/Interfloor_ceilings_load_calculation_frontend/ |
| Ноутбук и телефон в одной Wi-Fi сети | Реальный NestJS, PostgreSQL, Redis и MinIO через Vite reverse proxy | `https://IP_НОУТБУКА:5443/` |

### Локальный запуск с телефона

1. Запустить контейнеры бэкенда из `~/web/Interfloor_ceilings_load_calculation_backend/interfloor_ceilings_load_calculation_backend`:

```bash
docker compose up -d
```

Redis для сессий должен быть доступен по адресу из `.env` бэкенда (по умолчанию `localhost:6379`). В существующем `docker-compose.yml` бэкенда Redis отсутствует: используйте уже установленный Redis/контейнер. В текущем окружении контейнер называется `redis`: если он остановлен, выполните `docker start redis`. Не создавайте второй на занятом порту.

2. Из той же папки запустить бэкенд:

```bash
npm run start:dev
```

Если API уже отвечает на `http://localhost:3000/api/floor-loads`, второй процесс запускать не нужно.

3. В отдельном терминале настроить и запустить фронтенд:

```bash
cd ~/web/Interfloor_ceilings_load_calculation_frontend
npm ci
npm run certs
npm run build
npm run preview:https
```

`npm run certs` автоматически включает текущие IPv4 адреса физических сетевых интерфейсов в SAN сертификата. Дополнительный адрес можно передать так: `npm run certs -- 192.168.0.154`. После смены IP повторить команду и перезапустить preview. Корневой CA при повторном запуске сохраняется.

4. Установить `.certs/ca.crt` на ноутбуке и телефоне как доверенный центр сертификации. Это публичный сертификат. Для передачи на телефон можно запустить `npm run dev` в ещё одном терминале и скачать `http://IP_НОУТБУКА:5173/local-ca.crt`. Если 5173 занят уже работающим фронтендом, он тоже отдаёт этот файл. На Android выбрать установку **сертификата CA**, на iOS установить профиль и затем включить полное доверие сертификату. Для Firefox на ноутбуке: Настройки → Приватность и защита → Сертификаты → Просмотр сертификатов → Центры сертификации → Импортировать `.certs/ca.crt`.

5. Открыть на телефоне `https://IP_НОУТБУКА:5443/`. Конкретные Local/Network URL печатает Vite. На момент настройки адрес Wi-Fi — `192.168.0.154`. Должно отсутствовать предупреждение о недоверенном сертификате. Войти существующим пользователем и проверить каталог, ленту/подробности и добавление. Приложение обращается к `/api` и `/s3` того же адреса ноутбука, а не к localhost телефона.

Для разработки с hot reload: `npm run dev:https`. Для проверки устанавливаемой PWA и offline нужен production build + preview, как выше. `npm run dev` остаётся обычным HTTP-режимом ЛР6.

Сертификаты создаются OpenSSL. `.certs/` и публичная копия `public/local-ca.crt` исключены из git. Приватные ключи не входят в `dist` и в репозиторий.

### GitHub Pages

```bash
npm run deploy
```

`predeploy` сначала запускает `npm run build:pages`, затем `gh-pages` публикует готовую сборку по SSH. Используется существующий SSH-ключ GitHub; `origin` проекта остаётся без изменений. В Settings → Pages выбрать **Deploy from a branch → gh-pages → /(root)**, если Pages ещё не включён. Публикация исходников `adaptability` и публикация статической сборки `gh-pages` — отдельные операции.

Для проверки сборки Pages локально:

```bash
npm run build:pages
npm run preview:pages
```

Открыть `http://localhost:4173/Interfloor_ceilings_load_calculation_frontend/`. Параметры `.env.pages` задают `base` и `VITE_MOCK_ONLY=true`. Все пути к локальным медиа учитывают `BASE_URL`, роутер использует `basename`. Для прямого открытия маршрутов в Pages подготовлен `404.html`. Вход в демонстрационном режиме отключён; каталог, фильтр, детали и лента работают без API.
