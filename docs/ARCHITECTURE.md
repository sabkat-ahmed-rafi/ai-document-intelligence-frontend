# Architecture & Conventions

## Folder Layout

```text
src/
├── app/                  # Thin Next.js 16 App Router pages & layouts only
│   ├── (auth)/           # /login, /register, /forgot-password
│   └── dashboard/        # Nested layout (WorkspaceShell)
│       ├── page.tsx      # /dashboard (New chat)
│       ├── chat/[threadId]/page.tsx  # /dashboard/chat/:threadId (Active conversation)
│       └── library/page.tsx          # /dashboard/library (Collections & documents)
├── components/           # App-wide providers, theme toggle, and UI primitives (ui/)
├── config/               # Environment variables (env.ts)
├── lib/                  # Shared utilities (sse-client.ts, error-utils.ts, utils.ts)
├── store/                # Redux store & RTK Query base apiSlice
└── features/             # Self-contained domain modules
    ├── auth/             # Login, register, settings + sub-feature: password-reset/
    ├── chat/             # Sub-features: sidebar/, conversation/, citations/
    ├── collections/      # Collection CRUD modals & list
    ├── dashboard/        # Workspace shell & library view
    ├── documents/        # Document list + sub-features: upload/, search/, detail/
    └── home/             # Landing page + sub-feature: demo-inspector/
```

## Core Rules

1. **Feature-first, sub-feature-ready**: Every domain lives in `src/features/<name>/`. When a feature contains distinct capabilities (for example, `documents` has `upload`, `search`, and `detail`), each sub-feature lives under `features/<sub-feature>/` with its own `hooks/`, `components/`, `utils/`, and `types/`.
2. **Separation of concerns**: Business logic, API calls, form state, and side-effects belong in `hooks/`. Components in `components/` should stay purely presentational.
3. **150-line file limit**: Every source file under `src/` must stay at or below 150 lines. When a file grows past 150 lines, split out a custom hook, a helper in `utils/`, or a focused sub-component.
4. **Thin route files**: Files under `src/app/` only wire routes to feature views (e.g., `HomeView`, `DashboardView`, `LoginView`).
5. **Direct imports over heavy barrels**: Inside features, prefer direct relative imports (`../hooks/...`, `../../components/...`) to keep bundles lean and avoid circular dependencies.

## Feature Anatomy

```text
src/features/<feature>/
├── api/          # RTK Query injectEndpoints() definitions
├── hooks/        # State, effects, and mutation handlers
├── components/   # Presentational UI components
├── utils/        # Pure formatters, parsers, Zod schemas
├── types/        # Domain TypeScript interfaces
├── features/     # Nested sub-features (same anatomy)
└── index.ts      # Minimal public exports for cross-feature consumers
```

## Adding a New Feature

1. Create `src/features/<name>/` with only the folders you need (`components/`, `hooks/`, `api/`, `types/`).
2. Inject any new endpoints into `apiSlice` (`src/store/services/api-slice.ts`) and add a tag type if the data is cached.
3. Keep every file ≤ 150 lines and place all interactive logic inside a `use-<name>.ts` hook.
4. Reuse shared UI primitives from `src/components/ui/` (`Modal`, `ConfirmDialog`, `Button`, `Input`) instead of duplicating dialog or button markup.
5. Add a short guide under `docs/features/<name>.md` covering flows, hooks, and gotchas.
