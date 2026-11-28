# Helpdesk: Assignment 1, Project Setup

Phase 1 of a support ticket management system: a React client, an Express server and a PostgreSQL database in Docker, connected with Prisma. See [project-scope.md](project-scope.md) for the full scope.

## Students

* Your Name Here

## Requirements

| Tool | Version used | Notes |
| --- | --- | --- |
| Node.js | v26.13.1 | Includes npm |
| Git | 2.56.1 (Windows) | |
| Docker Desktop | Docker 29.9.3 | Runs PostgreSQL |
| PostgreSQL | 17 | Docker image `postgres:17`; no local install needed |
| Prisma | 7.10.1 | `prisma`, `@prisma/client` and `@prisma/adapter-pg`, all version 7 |
| Vite | 8.4.0 | Client dev server |

Other library versions (React, React Router, Tailwind CSS, Express, TypeScript, tsx) are in `client/package.json`, `server/package.json` and the lock files.

## Setup from a clean copy

Make sure Docker Desktop is running and ports 5432, 3000 and 5173 are free.

```bash
git clone https://github.com/Abigail1999-ai/helpdesk1.git
cd helpdesk1

# 1. Start PostgreSQL in Docker (wait a few seconds)
docker compose up -d

# 2. Server: install, create the settings file, create the tables
cd server
npm install
copy .env.example .env      # on Mac/Linux: cp .env.example .env
npm run db:migrate
cd ..

# 3. Client: install
cd client
npm install
cd ..
```

The values in `server/.env.example` already match the database in `compose.yaml`, so no edits are needed.

## Running the app

Open two terminals.

```bash
# Terminal 1: server
cd server
npm run dev

# Terminal 2: client
cd client
npm run dev
```

| What | URL |
| --- | --- |
| Client (React) | http://localhost:5173 |
| Server (Express API) | http://localhost:3000 |
| Health check | http://localhost:3000/api/health |

The client forwards `/api` requests to the server. The welcome screen calls `GET /api/health` and shows the response:

![Welcome screen showing the server response](docs/welcome-screen.png)

## Database (PostgreSQL in Docker)

| Setting | Value |
| --- | --- |
| Image | `postgres:17` |
| Container name | `helpdesk-postgres` |
| Port | 5432 |
| Database | `helpdesk` |
| User / password | `postgres` / `postgres` (local development only) |
| Storage | Docker volume `pgdata`, so data survives restarts |
| Connection string | `postgresql://postgres:postgres@localhost:5432/helpdesk?schema=public` |

Persistence test: I created a table with one row, ran `docker compose down` (which deletes the container) and `docker compose up -d`, then queried the table. The row was still there.

![Data still present after the container was recreated](docs/docker-persistence.png)

## Prisma

* Schema: `server/prisma/schema.prisma` (one small model, `Ticket`, and a `TicketStatus` enum).
* Migration: `server/prisma/migrations/`.
* Test: `npm run db:test` (in `server`) saves a sample ticket, reads it back, prints it and deletes it.

![Prisma test output with RESULT: PASS](docs/prisma-test.png)

## Submission checks

| # | Check | Result |
| --- | --- | --- |
| 1 | Client and server run, and the client gets a response from the server | Pass |
| 2 | PostgreSQL runs in Docker, is reachable by the server, and keeps data after `down` / `up` | Pass |
| 3 | Migration applied; Prisma writes and reads a sample record | Pass (`RESULT: PASS`) |
| 4 | Notifier installed and a notification shown | Not done, see Known issues |
| 5 | Project can be set up from a clean copy using only this README | TODO: run the steps above in a fresh folder and update this row |

## Agent review example

While installing Prisma I used an AI assistant (Claude, in chat). It told me to run `npm install -D prisma`. That installed Prisma 8 (the newest version), but the schema and `prisma.config.ts` were written for Prisma 7. `npx prisma migrate dev` and `npx prisma generate` were rejected with "is a Prisma 7 command and is not available in Prisma 8", and `npm run db:test` failed because the generated client did not exist.

What I checked: I read the error message and saw it was a version mismatch, not a mistake in my code or schema. What I did: I installed version 7 explicitly (`npm install @prisma/client@7 @prisma/adapter-pg@7` and `npm install -D prisma@7`). After that the migration, `generate` and `db:test` all worked. Lesson: do not install a tool without a pinned version when the code is written for a specific major version, and check the tool's version against the code.

## Notifier

Not completed. The assignment asks to connect the Notifier (Agent Notifications) to Claude Code, and I did not have access to Claude Code (free account, Claude Code asked for a paid plan). I asked the lecturer whether another agent or a different arrangement is acceptable. This section will be updated if that changes.

## Known issues and incomplete parts

* **Notifier is not installed** (see above).
* **Only Phase 1 is built.** Login, tickets, AI features, email and the dashboard are for later phases.
* **Database passwords are for local development only.** `compose.yaml` and `server/.env.example` use `postgres` / `postgres`.
* **Clean-copy check (row 5) still needs to be run.**
