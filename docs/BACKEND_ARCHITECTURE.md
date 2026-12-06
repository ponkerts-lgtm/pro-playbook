# Backend & Database Architecture Guide

This guide explains how the **Pro Coaches Playbook** backend works in plain English—why each choice was made, how data stays isolated between teams, and how to run it locally or deploy it to any cloud/client database.

---

## 1. System Topology & Agnostic Design

```mermaid
flowchart LR
  Client["React + Vite Frontend<br/>(Offline-first localStorage + Cloud Sync)"] -->|"HTTPS / Cookie Session<br/>/api/v1/*"| API["Express 5 Modular Monolith<br/>(Routes -> Zod -> Services -> Repos)"]
  API -->|"DATABASE_URL unset<br/>(Local / Zero Setup)"| SQLite["Node 22 Built-in SQLite<br/>./data/playbook.sqlite"]
  API -->|"DATABASE_URL=postgres://...<br/>(AWS, Neon, Supabase, Railway, VPS)"| Postgres["PostgreSQL 15+"]
```

### Why this beats vendor lock-in
- **One codebase, any SQL host:** The backend uses a clean `DatabaseClient` interface ([types.ts](../server/src/db/types.ts)). Locally, it runs on Node 22's built-in SQLite with **zero** Docker or database installs. When a customer wants AWS RDS, Neon, Supabase, Railway, or their own private Postgres server, you change **one environment variable** (`DATABASE_URL=postgres://...`).
- **Self-contained auth:** Passwords are salted and hashed with Node's built-in `scryptSync` + `timingSafeEqual` ([crypto.ts](../server/src/lib/crypto.ts)). Sessions use `HttpOnly` cookies whose tokens are SHA-256 hashed in the database. You don't depend on Clerk, Auth0, or Firebase.
- **Offline-first safety:** If the backend isn't running or a coach hasn't signed in, the frontend keeps working seamlessly using browser `localStorage`.

---

## 2. Core Data Model & Ownership

```mermaid
erDiagram
  users ||--o{ sessions : "holds"
  users ||--o{ organization_members : "joins"
  organizations ||--o{ organization_members : "has"
  organizations ||--|| organization_settings : "configures"
  organizations ||--o{ plays : "owns"
  organizations ||--o{ counter_plays : "owns"

  users {
    text id PK
    text email UK
    text password_hash
    text ui_theme_preference
    text ui_accent
  }
  organizations {
    text id PK
    text name
    text slug UK
  }
  organization_members {
    text organization_id PK,FK
    text user_id PK,FK
    text role "owner | coach | player"
  }
  organization_settings {
    text organization_id PK,FK
    text court_theme
    text court_appearance_json
    text roster_labels_json
    int version
  }
  plays {
    text id PK
    text organization_id FK
    text client_key
    text play_name
    text steps_json
    int version
  }
  counter_plays {
    text id PK
    text organization_id FK
    text play_ref_id
    text name
    text steps_json
    int version
  }
```

### How Data Isolation & Roles Work
1. **Multi-Tenancy:** Every play, counter play, and court setting belongs to an `organization_id` (a team/club workspace). Every database query filters by `organization_id` after verifying the signed-in user is in `organization_members`.
2. **RBAC Roles:**
   - `owner` (Head Coach): full control, including inviting/changing team members.
   - `coach` (Assistant Coach): can create/edit/delete plays, counters, and court settings.
   - `player` (Viewer): can read/animate the team's playbook (`200 OK`), blocked from editing (`403 Forbidden`).

---

## 3. Request Lifecycle & Session Timeouts

1. **Request arrives** -> `requestContextMiddleware` assigns a `request_id` for structured JSON logs.
2. **Auth & Session Timeout check** -> `createRequireAuth` reads the `pcp_session` `HttpOnly` cookie, hashes it with SHA-256, and verifies a non-expired row in `sessions` (`401` if invalid):
   - **Standard session (`rememberMe: false`, default):** Uses a browser session cookie, enforces a **30-minute inactivity timeout** (`SESSION_IDLE_TIMEOUT_MINUTES=30`) and **8-hour max lifetime** (`SESSION_SHORT_TTL_HOURS=8`), and shows a 2-minute client warning banner with a `"Stay signed in"` button (`POST /api/v1/auth/keep-alive`).
   - **"Keep me signed in" (`rememberMe: true`):** Issues a persistent `HttpOnly` cookie valid for **30 days** (`SESSION_TTL_DAYS=30`).
3. **Validation** -> Zod schemas in `server/src/schemas/` validate every input (`422` on invalid fields).
4. **Permissions & Business Logic** -> Services in `server/src/services/` verify team membership & role (`403` if unauthorized), run multi-step writes inside atomic `db.transaction(...)`, and use `Idempotency-Key` / `clientKey` upserts so retries never create duplicate plays.
5. **Safe Error Handling** -> `errorMiddleware` returns clean JSON errors without ever exposing SQL errors or stack traces.

---

## 4. Running Locally & Deploying

### Local Development (Zero DB Setup)
1. Copy `.env.example` to `.env` (optional—defaults work out of the box).
2. Start the backend API (port `4000`) and frontend Vite server (port `5173`) in two terminals:
   ```bash
   npm run dev:server
   npm run dev
   ```
3. Run automated backend tests anytime:
   ```bash
   npm run test:server
   ```

### Switching to Any PostgreSQL Database (Production / Client Host)
1. Set `DATABASE_URL` in `.env` or your host's environment panel:
   ```env
   NODE_ENV=production
   PORT=4000
   DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/playbook
   DATABASE_SSL=true
   CORS_ORIGIN=https://your-frontend-domain.com
   COOKIE_SECURE=true
   ```
2. Build and run migrations + server:
   ```bash
   npm run build:server
   npm run migrate
   npm run start:server
   ```
3. Health checks for load balancers/monitoring:
   - Liveness: `GET /health` -> `200 { status: "ok" }`
   - Database readiness: `GET /ready` -> `200 { status: "ready", dialect: "postgres" | "sqlite" }`
