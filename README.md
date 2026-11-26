# Личный кабинет каталога курсов · Lab 9

Запустите FastAPI по инструкции в соседнем проекте course-catalog-api. В PowerShell из папки фронтенда выполните:

```powershell
npm.cmd ci
Copy-Item .env.example .env.local
npm.cmd run dev
```

Откройте http://localhost:3000/account в браузере. Новая сессия начинается с формы входа. Для демонстрации используйте aigerim@example.com и пароль `aigerim-demo-pass`. После входа кабинет показывает почту и роль. Кнопка «Выйти» завершает браузерную сессию.

Server Action отправляет форму в FastAPI. JWT записывается сервером в cookie `session` на 900 секунд с признаками HttpOnly, Secure и SameSite=Lax. Proxy проверяет наличие cookie, затем серверная функция verifySession вызывает GET /me. Браузер обращается к Next.js, API_URL хранится в .env.local. Для размещения вне localhost нужен HTTPS.

`npm.cmd run build` собирает production-версию. `npm.cmd run start` запускает её.
