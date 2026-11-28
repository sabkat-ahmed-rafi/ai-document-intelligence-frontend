# Chat Feature (`src/features/chat/`)

Provides the conversational Q&A workspace, thread sidebar, streaming responses, and side-by-side citation inspection.

## Structure

```text
src/features/chat/
├── api/chat-api.ts
├── utils/sse-stream.ts
├── types/index.ts
└── features/
    ├── sidebar/       # use-chat-sidebar.ts + chat-sidebar, collapsed-sidebar, collections, thread-item, user-footer
    ├── conversation/  # use-chat-stream.ts + chat-view, message-bubble, prompt-input, welcome-canvas
    └── citations/     # parse-citations.tsx + citation-pills-bar, citation-inspector-drawer
```

## Key Behaviors

- **Optimistic User Messages**: When sending a question, `useChatStream` immediately renders `pendingUserMessage` before tokens arrive, then clears transient state once `done` triggers `refetchThread()`.
- **Thread Auto-Creation**: Sending a prompt without an active thread automatically calls `POST /threads` (scoped to `activeCollectionId` if selected) before opening the SSE stream.
- **Streaming & Cancellation**: `streamThreadChat` streams `metadata` (citations) → `token` → `done` events. Clicking Stop aborts the `AbortController` and refreshes the thread.
- **Interactive Citations (`features/citations/`)**: Inline `[1]` / `[Source 1]` markers and the footer source pills open `CitationInspectorDrawer`, which displays the quoted passage and lets users click **Open document details** to launch `DocumentDetailModal` directly.
- **Document & Collection Picker (`chat-scope-picker.tsx`)**: Directly inside the chat prompt input, users can switch between **All documents**, any **Collection**, or any **ready Document**. The selected `collection_id` or `document_id` is sent on both new thread creation (`POST /threads`) and each chat message (`POST /threads/{id}/chat`), allowing mid-chat scope switching.
- **Drag-and-Drop Upload**: Dropping files onto `ChatWelcomeCanvas` passes the `File[]` directly into `DocumentUploadModal` pre-populated and ready to upload.
