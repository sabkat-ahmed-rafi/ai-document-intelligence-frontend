# Documents Feature (`src/features/documents/`)

Manages document listing, uploading, content search, live processing status, summaries, and file details.

## Structure

```text
src/features/documents/
├── api/documents-api.ts
├── hooks/use-document-list.ts
├── utils/{file-helpers,sse-progress}.ts
├── types/{document.types,search.types,index}.ts
├── components/{document-list,document-card,document-list-states,document-status-badge}.tsx
└── features/
    ├── upload/   # use-document-upload.ts + modal, dropzone, collection picker, staged files
    ├── search/   # use-document-search.ts + toolbar, mode bar, result cards
    └── detail/   # use-document-detail.ts + normalize-summary.ts + progress banner, summary/info tabs, footer
```

## Key Behaviors

- **Live Status Updates**: `useDocumentList` subscribes to `GET /documents/progress/stream` only while at least one document is `pending` or `processing`, and triggers a `refetch()` when a terminal event arrives.
- **Upload Sub-Feature (`features/upload/`)**: Supports multi-file drag-and-drop (up to 50 MB per file), inline new-collection creation, and `initialFiles` passthrough (used when dropping files onto the chat welcome screen).
- **Search Sub-Feature (`features/search/`)**: Toggles between local filename filtering and backend passage search (`hybrid`, `vector`, `keyword`, labeled **Smart**, **Meaning**, and **Exact words** for users).
- **Detail Sub-Feature (`features/detail/`)**: Streams single-document progress (`GET /documents/{id}/progress`) with a smooth stage progress bar, renders normalized summaries & extracted details, and supports re-processing, downloading, and deleting.
- **Safe Deletion**: Deleting from `DocumentList` uses `ConfirmDialog` rather than `window.confirm()`.
