# State & Data Layer

## Redux Store (`src/store/`)

The app uses **Redux Toolkit** with two slices:
- `auth` (`src/features/auth/slices/auth-slice.ts`): Holds the authenticated `user` object and session initialization status.
- `api` (`src/store/services/api-slice.ts`): Central RTK Query slice where every feature injects its endpoints via `apiSlice.injectEndpoints(...)`.

## RTK Query Cache Tags

`apiSlice` defines four cache tags: `User`, `Collections`, `Documents`, and `Threads`.

| Mutation | Invalidated Tags |
| --- | --- |
| Create / Update Collection | `Collections` |
| Delete Collection | `Collections`, `Documents` (cascade delete) |
| Upload / Process / Delete Document | `Documents`, `Collections` (updates document counts) |
| Generate Document Summary | `Documents` (specific ID) |
| Create / Rename / Delete Thread | `Threads` |

## Silent Token Refresh Mutex

Authentication uses HTTP-only cookies (`access_token`, `refresh_token`) sent automatically via `credentials: "include"`.

In `src/store/services/api-slice.ts`, `baseQueryWithReauth` wraps `fetchBaseQuery` with an `async-mutex` lock:
1. If any non-auth request returns `401 Unauthorized`, the first failing request acquires the mutex and calls `POST /auth/refresh-token`.
2. Concurrent `401` requests wait on `mutex.waitForUnlock()` instead of firing duplicate refresh calls.
3. If refresh succeeds, all queued requests replay automatically. If refresh fails, `logout()` is dispatched and the workspace auth guard redirects to `/login`.

## Shared SSE Client (`src/lib/sse-client.ts`)

Both **document processing progress** (`GET`) and **streaming chat responses** (`POST`) consume Server-Sent Events using `streamSse(url, options)`:
- Sends `credentials: "include"` so HTTP-only cookies authenticate the stream.
- Parses `\n\n`-delimited `event:` / `data:` blocks via `ReadableStream` + `TextDecoder`.
- Supports cancellation via `AbortSignal` (component unmount or user clicking "Stop").
- Stops early when `onEvent` returns `false` (used when a document reaches a terminal `completed` or `failed` state).
