# DocIntel AI — Frontend

Web client for **DocIntel AI**: upload PDFs, contracts, and reports, organize them into collections, search inside documents, and ask questions with clickable page references.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Redux Toolkit / RTK Query**, and **Tailwind CSS v4**.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). API requests to `/api/*` are proxied to the FastAPI backend configured in `next.config.ts` (`http://127.0.0.1:8000` by default).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Next.js dev server (Turbopack) |
| `npm run build` | Production build + TypeScript verification |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint (React 19 & Next.js rules) |

## Documentation

Each topic has its own focused guide in `docs/`:

- [Architecture & Conventions](docs/architecture.md) — Folder structure, feature/sub-feature anatomy, 150-line limit, and how to add features.
- [State & Data Layer](docs/state-and-data.md) — Redux store, RTK Query tags, token refresh mutex, and shared SSE client.
- [API Contracts](docs/api-contracts.md) — Backend endpoints, auth cookies, and SSE event formats.
- [UI & Design System](docs/ui-and-design.md) — Dual theme, shared UI primitives, motion tokens, and copywriting rules.
- Feature Guides:
  - [Auth](docs/features/auth.md)
  - [Collections](docs/features/collections.md)
  - [Documents](docs/features/documents.md)
  - [Chat](docs/features/chat.md)
