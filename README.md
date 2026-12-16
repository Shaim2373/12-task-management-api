# Taskflow — Task Management API

A task management dashboard backed by a Node.js REST API and SQLite database.

## Features
- Create, edit and delete tasks
- Search/filter tasks
- Track task priority and status
- REST API with validation and persistent storage
- Register/login interface with bearer-token storage
- Optional API authentication enforcement

The browser UI calls the backend API; task records are not stored only in localStorage.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

## API
- `GET /api/health`
- `GET /api/tasks?q=keyword`
- `GET /api/tasks/:id`
- `POST /api/tasks` — `{"title":"Ship feature","priority":1,"status":"todo"}`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`

## Authentication and storage
Authentication is optional by default. To require a valid bearer token for task API routes, set `AUTH_REQUIRED=true` and provide a random `SESSION_SECRET` of at least 32 characters.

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

Task records use SQLite in `data/app.sqlite`; account hashes are stored in `data/users.json`.

## Scope
Authenticated accounts currently share the same application workspace; per-user tenant/record ownership isolation is not implemented. This is a portfolio task manager/API MVP, not a production multi-tenant SaaS. Add role-based access, HTTPS, backups, rate limiting and monitoring before public deployment.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite · Node test runner

## License
MIT
