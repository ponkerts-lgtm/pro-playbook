# Pro Coaches' Playbook

Interactive basketball play visualizer, counter-play studio, dry-erase coaching board, and multi-team cloud workspace built with React, TypeScript, Express 5, and an agnostic SQL layer (SQLite locally, PostgreSQL in production).

## Features
- **Login-First Team Workspaces:** Email + password auth (`scrypt`), `HttpOnly` session cookies, 30-minute inactivity timeout with a 2-minute warning banner, optional **Keep me signed in (30 days)**, and RBAC roles (`owner`, `coach`, `player`).
- **Interactive Coaching Board:** Half-court, Full-court, BLOB, and SLOB views with smooth step animation, live player dragging, dry-erase marker canvas, Read & React quiz mode, and PDF print export.
- **Court & Theme Customization:** Curated arena palettes + custom Floor/Paint/Lines/Apron colors, center-court logo stamp (monogram, vector crest, or uploaded image with smart aspect fitting), and per-user Light/Dark/System + Studio Accent preferences.
- **Database-Agnostic Backend:** Runs locally with zero setup via Node 22's built-in SQLite (`file:./data/playbook.sqlite`), or connects to any PostgreSQL host (`DATABASE_URL=postgres://...`) with versioned, reversible SQL migrations.

## Project Structure

```text
├── src/                        # React + Vite + Tailwind frontend
│   ├── components/
│   │   ├── auth/               # LoginScreen, blurred CourtBackdrop, SessionWarningBanner
│   │   ├── builder/            # Interactive CounterPlayBuilderModal & BuilderMiniCourt
│   │   ├── coaching/           # CoachCalloutCard, TacticalAnalysisCard, QuizModeCard
│   │   ├── court/              # Court surfaces, CenterCourtLogo, toolbars, PlaybackControls
│   │   ├── layout/             # AuthenticatedStudio, AppHeader, CloudAccountModal, StudioModals
│   │   └── ui/                 # Reusable primitives (Button, Badge, Modal, SegmentedControl, Icons)
│   ├── context/                # StudioDisplayContext
│   ├── data/                   # Built-in plays & counter-plays
│   ├── helpers/                # Geometry, animation math, canvas drawing, court appearance, storage
│   ├── hooks/                  # Cloud workspace, session timeout, animation, quiz, dry-erase hooks
│   └── services/               # Typed /api/v1/* client
├── server/                     # Express 5 + TypeScript backend
│   ├── migrations/             # Versioned .up.sql / .down.sql for sqlite & postgres
│   ├── src/
│   │   ├── db/                 # DatabaseClient abstraction, Postgres & SQLite adapters, migrator
│   │   ├── lib/                # Env config, crypto, UUIDv7, structured logger, AppError
│   │   ├── middleware/         # Auth, rate limiting, request context, safe error handler
│   │   ├── repositories/       # Parameterized SQL queries
│   │   ├── routes/             # Health, auth, orgs, and playbook endpoints
│   │   ├── schemas/            # Zod edge validators
│   │   └── services/           # Business logic, RBAC, and transactions
│   └── tests/                  # Integration tests (migrations, auth, RBAC, IDOR, timeouts, idempotency)
└── docs/
    └── BACKEND_ARCHITECTURE.md # Plain-English backend & deployment guide
```

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Create your local environment file:**
   ```bash
   cp .env.example .env
   ```
3. **Start the backend API (Terminal 1):**
   ```bash
   npm run dev:server
   ```
   *(Automatically creates `data/playbook.sqlite`, applies migrations, and listens on `http://localhost:4000`.)*
4. **Start the frontend (Terminal 2):**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`, click **Create account**, and start diagramming.

## Verification & Production Commands

```bash
npm run typecheck         # Frontend TypeScript check
npm run typecheck:server  # Backend TypeScript check
npm run test:server       # Backend integration & security tests
npm run build             # Production frontend bundle (dist/)
npm run build:server      # Production backend build (dist-server/)
npm run migrate           # Apply SQL migrations manually
```

See [docs/BACKEND_ARCHITECTURE.md](docs/BACKEND_ARCHITECTURE.md) for PostgreSQL production setup.
