# Taskflow — Task Management API

Task management dashboard with a browser-local demo UI and a separately testable Node.js REST API.

## Browser UI
- Create and manage tasks
- Filter tasks by status/priority
- Local sample data and localStorage persistence

The browser UI currently uses a local adapter and is **not yet wired to the REST API**.

## REST API
- `GET /api/health`
- `GET /api/tasks?q=keyword`
- `GET /api/tasks/:id`
- `POST /api/tasks` — `{"title":"Ship feature","priority":1,"status":"todo"}`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
- Optional bearer-token authentication via `/api/auth/register`, `/api/auth/login`, and `/api/auth/me`
- SQLite record persistence and request validation

## Run and test
Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

To require authentication, set a random `SESSION_SECRET` of at least 32 characters and enable `AUTH_REQUIRED=true`.

Bash:
```bash
AUTH_REQUIRED=true SESSION_SECRET="replace-with-a-random-secret-at-least-32-chars" npm start
```

PowerShell:
```powershell
$env:AUTH_REQUIRED="true"
$env:SESSION_SECRET="replace-with-a-random-secret-at-least-32-chars"
npm start
```

Credentials are stored in `data/users.json`; tasks use SQLite in `data/app.sqlite`.

## Limitations
The UI and API are separate; authentication is optional unless enabled. This is a learning/portfolio API, not a production task SaaS.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite

## License
MIT
