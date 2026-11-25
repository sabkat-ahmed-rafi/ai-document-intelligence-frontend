# Collections Feature (`src/features/collections/`)

Lets users organize documents into named collections and scope chat or document search to a specific collection.

## Structure

```text
src/features/collections/
├── api/collections-api.ts
├── hooks/use-collections-list.ts
├── utils/collection-validation.ts
├── types/index.ts
└── components/
    ├── collections-list.tsx
    ├── collection-card.tsx
    ├── create-collection-modal.tsx
    ├── edit-collection-modal.tsx
    └── delete-collection-dialog.tsx
```

## Key Behaviors

- **Filtering & Modals**: `useCollectionsList` owns the client-side search filter and modal open states (`isCreateOpen`, `editingCollection`, `deletingCollection`), keeping `CollectionsList` presentational.
- **Shared Primitives**: `CreateCollectionModal` and `EditCollectionModal` wrap the shared `Modal` (`src/components/ui/modal.tsx`). `DeleteCollectionDialog` wraps `ConfirmDialog`.
- **Cascade Delete**: Deleting a collection that contains documents permanently deletes those documents on the backend. `DeleteCollectionDialog` displays a clear warning when `collection.document_count > 0`, and `deleteCollection` invalidates both `Collections` and `Documents` cache tags.
