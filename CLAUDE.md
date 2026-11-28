# CLAUDE.md

Support ticket management system (Helpdesk). This repository currently contains Phase 1 only (project setup).

## Source of truth

- `project-scope.md`: project scope. Follow it over any other document.
- `tech-stack.md`: chosen technologies.
- `implementation-plan.md`: phased task list. Tick a task only after verifying it works.

## Project structure


## Commands

Client and server are separate npm projects. Run each command in the folder shown.

| Where | Command | What it does |
| --- | --- | --- |
| root | `docker compose up -d` | Start PostgreSQL |
| root | `docker compose down` | Stop PostgreSQL (data is kept in the `pgdata` volume) |
| server | `npm install` | Install dependencies and generate the Prisma client |
| server | `npm run dev` | Start the API on http://localhost:3000 |
| server | `npm run db:migrate` | Apply migrations (creates the tables) |
| server | `npm run db:generate` | Regenerate the Prisma client |
| server | `npm run db:test` | Save a sample ticket, read it back, delete it |
| client | `npm install` | Install dependencies |
| client | `npm run dev` | Start the client on http://localhost:5173 |
| client | `npm run build` | Type-check and build the client |

## Conventions and gotchas

- Use Prisma 7 (`prisma@7`, `@prisma/client@7`, `@prisma/adapter-pg@7`). The code and config are written for version 7.
- In Prisma 7, `prisma migrate dev` does not regenerate the client. Run `npm run db:generate` after schema changes.
- The server is ESM: relative imports need the `.js` extension (for example `./db.js`).
- Import the Prisma client from `./generated/prisma/client.js` through the shared `prisma` export in `src/db.ts`.
- React Router: import from `react-router`.
- Tailwind CSS v4: no `tailwind.config.js`; it is configured through `@tailwindcss/vite` and `@import "tailwindcss"` in `src/index.css`.
- Never commit `.env` files. Add new variables to `server/.env.example`.
