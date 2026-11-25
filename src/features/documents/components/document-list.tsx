"use client";

import React from "react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useDocumentList } from "../hooks/use-document-list";
import { DocumentCard } from "./document-card";
import { DocumentListSkeleton, DocumentListEmpty } from "./document-list-states";
import { DocumentUploadModal } from "../features/upload/components/document-upload-modal";
import { DocumentDetailModal } from "../features/detail/components/document-detail-modal";
import { DocumentSearchToolbar } from "../features/search/components/document-search-toolbar";
import { SemanticSearchResults } from "../features/search/components/semantic-search-results";

interface DocumentListProps {
  initialCollectionId?: string;
  onOpenUpload?: () => void;
  showUploadButton?: boolean;
}

export function DocumentList({
  initialCollectionId,
  onOpenUpload,
  showUploadButton = true,
}: DocumentListProps) {
  const list = useDocumentList(initialCollectionId);

  const handleOpenUpload = () => {
    if (onOpenUpload) {
      onOpenUpload();
    } else {
      list.setIsUploadOpen(true);
    }
  };

  return (
    <div className="space-y-4">
      <DocumentSearchToolbar
        isAiSearch={list.isAiSearch}
        onToggleAiSearch={(active) => {
          list.setIsAiSearch(active);
          if (!active) list.setSearchResults(null);
        }}
        filterQuery={list.searchQuery}
        onFilterQueryChange={list.setSearchQuery}
        semanticQuery={list.semanticQuery}
        onSemanticQueryChange={list.setSemanticQuery}
        searchMode={list.searchMode}
        onSearchModeChange={list.setSearchMode}
        onExecuteSemanticSearch={list.handleExecuteSemanticSearch}
        isSearching={list.isSearching}
        collections={list.collections}
        selectedCollectionId={list.selectedCollectionId}
        onSelectCollection={list.setSelectedCollectionId}
        totalDocsCount={list.rawDocuments.length}
        onOpenUpload={showUploadButton ? handleOpenUpload : undefined}
      />

      {list.isAiSearch && (list.searchResults !== null || list.isSearching) ? (
        <SemanticSearchResults
          results={list.searchResults || []}
          isLoading={list.isSearching}
          searchQuery={list.semanticQuery}
          documentsMap={list.documentsMap}
          onSelectDocument={list.setSelectedDocId}
          onClearSearch={list.handleClearSemanticSearch}
        />
      ) : list.isLoading ? (
        <DocumentListSkeleton />
      ) : list.filteredDocuments.length === 0 ? (
        <DocumentListEmpty searchQuery={list.searchQuery} onOpenUpload={handleOpenUpload} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {list.filteredDocuments.map((doc) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              collectionName={doc.collection_id ? list.collectionMap.get(doc.collection_id) ?? null : null}
              isRetrying={list.retryingDocId === doc.id}
              onOpen={list.setSelectedDocId}
              onRequestDelete={list.setDeletingDoc}
              onRetry={list.handleRetryProcessing}
            />
          ))}
        </div>
      )}

      <DocumentUploadModal
        isOpen={list.isUploadOpen}
        onClose={() => list.setIsUploadOpen(false)}
        defaultCollectionId={list.selectedCollectionId}
      />

      {list.selectedDocId && (
        <DocumentDetailModal
          documentId={list.selectedDocId}
          onClose={() => list.setSelectedDocId(null)}
        />
      )}

      <ConfirmDialog
        isOpen={Boolean(list.deletingDoc)}
        onClose={() => list.setDeletingDoc(null)}
        onConfirm={list.handleConfirmDelete}
        title="Delete document?"
        confirmLabel="Delete document"
        isLoading={list.isDeleting}
        description={
          <>
            Are you sure you want to permanently delete{" "}
            <strong className="text-stone-900 dark:text-stone-100 font-semibold">
              &ldquo;{list.deletingDoc?.title || list.deletingDoc?.original_filename}&rdquo;
            </strong>
            ? This cannot be undone.
          </>
        }
      />
    </div>
  );
}
