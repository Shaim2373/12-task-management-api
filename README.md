# Taskflow — Task Management MVP

A task CRUD dashboard backed by a Node.js REST API and SQLite database.

## Implemented
- Create, edit, delete and search task records
- Title, priority and status fields
- Backend API validation and SQLite persistence
- Register/login interface and bearer-token storage
- Optional API authentication enforcement
- Responsive interface and safe text rendering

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

## Authentication and data
Authentication is optional by default. Set `AUTH_REQUIRED=true` and a random `SESSION_SECRET` of at least 32 characters to protect task API routes. Tasks use `data/app.sqlite`; password hashes use `data/users.json`.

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

## Not included yet
All authenticated users currently share the same dataset; per-user record ownership/isolation is not implemented. Kanban drag-and-drop, due dates, assignments, comments, notifications, projects/teams and per-user task isolation. This is a portfolio MVP, not a production task SaaS.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite · Node test runner

## License
MIT
