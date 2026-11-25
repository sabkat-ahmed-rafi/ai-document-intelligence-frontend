# API Contracts

All requests go through `/api/*`, rewritten by `next.config.ts` to the FastAPI backend (`http://127.0.0.1:8000/*`). Every authenticated request relies on HTTP-only cookies (`credentials: "include"`).

## Auth (`src/features/auth/api/auth-api.ts`)

| Endpoint | Method | Payload | Notes |
| --- | --- | --- | --- |
| `/auth/register` | `POST` | `{ email, password, first_name?, last_name? }` | Creates user account |
| `/auth/login` | `POST` | `{ email, password }` | Sets auth cookies, returns `User` |
| `/auth/me` | `GET` | — | Hydrates current session on app load |
| `/auth/refresh-token` | `POST` | — | Rotates cookies (called by `api-slice.ts` mutex) |
| `/auth/change-password` | `POST` | `{ current_password, new_password }` | Authenticated password update |
| `/auth/forgot-password` | `POST` | `{ email }` | Sends 6-digit recovery code |
| `/auth/verify-reset-code` | `POST` | `{ email, code }` | Exchanges code for short-lived reset token |
| `/auth/reset-password` | `POST` | `{ token, new_password }` | Applies new password |
| `/auth/logout` | `POST` | — | Clears auth cookies |

## Collections (`src/features/collections/api/collections-api.ts`)

| Endpoint | Method | Payload / Query |
| --- | --- | --- |
| `/collections` | `GET` | `?limit=50&offset=0` |
| `/collections` | `POST` | `{ name, description? }` |
| `/collections/{id}` | `GET` | — |
| `/collections/{id}` | `PATCH` | `{ name?, description? }` |
| `/collections/{id}` | `DELETE` | Cascade deletes documents inside the collection |

## Documents (`src/features/documents/api/documents-api.ts`)

| Endpoint | Method | Payload / Query | Notes |
| --- | --- | --- | --- |
| `/documents/upload` | `POST` | `multipart/form-data` (`files`, `file`, `title?`, `collection_id?` or `collection_name?`) | Returns `202 Accepted` with `uploaded[]` and `failed[]` |
| `/documents` | `GET` | `?collection_id=&limit=50&offset=0` | Lists documents with status & metadata |
| `/documents/{id}` | `GET` | — | Returns detail, metadata, and signed `download_url` |
| `/documents/{id}/process` | `POST` | `?run_in_background=true` | Re-queues processing for failed or updated files |
| `/documents/{id}/summary` | `GET` | — | Returns cached summary and extracted details |
| `/documents/{id}/summarize` | `POST` | — | Generates summary on demand |
| `/documents/{id}` | `DELETE` | — | Permanently deletes document |
| `/documents/search` | `POST` | `{ query, mode: "hybrid" \| "vector" \| "keyword", collection_id?, limit }` | Passage search across documents |

### Document Progress SSE
- `GET /documents/{id}/progress` — Single-document progress stream (`event: progress`).
- `GET /documents/progress/stream` — User-wide stream used by `DocumentList` while any document is `pending` or `processing`.

## Chat (`src/features/chat/api/chat-api.ts` & `sse-stream.ts`)

| Endpoint | Method | Payload / Query |
| --- | --- | --- |
| `/threads` | `POST` | `{ title?, collection_id?, document_id? }` |
| `/threads` | `GET` | `?limit=20&offset=0` |
| `/threads/{id}` | `GET` | Returns thread metadata + `messages[]` |
| `/threads/{id}` | `PATCH` | `{ title }` |
| `/threads/{id}` | `DELETE` | Soft-deletes thread |
| `/threads/{id}/chat` | `POST` | `{ message, stream: true, search_mode: "hybrid", top_k: 5 }` |

### Chat SSE Events (`POST /threads/{id}/chat`)
1. `event: metadata` — `{ thread_id, citations: CitationSource[] }`
2. `event: token` — `{ token: string }` (streamed incrementally)
3. `event: done` — `{ assistant_message_id, execution_time_ms }`
4. `event: error` — `{ error: string }`
