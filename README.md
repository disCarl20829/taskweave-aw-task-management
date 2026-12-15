# TaskWeave

**Collaborative Kanban workspace prototype**

TaskWeave was developed during a work immersion program as an exploration of a company-specific alternative to Trello. It was a learning and development initiative, not a confirmed production replacement.

## Features
- Board, list and card organization.
- Collaborative task management, user membership and activity tracking.
- Real-time board communication using Socket.IO.
- Session authentication and Google OAuth integration work.

## Stack
Node.js, Express, React, Vite, Bootstrap, MySQL and Socket.IO.

## Local development
Install Node.js compatible with the frontend Vite version and MySQL.
```bash
npm ci
# Configure .env using .env.example
node server.js
```
In a separate terminal:
```bash
cd frontend
npm ci
npm run dev
```
The backend defaults to port 3000; the frontend typically uses 5173. Configure the database in `db.js` and prepare the required schema before running. OAuth requires valid Google application credentials and matching callback settings.

## Status
Unfinished prototype. Database provisioning, authentication integration, testing and production hardening require further work. The default branch is `prototype`.
