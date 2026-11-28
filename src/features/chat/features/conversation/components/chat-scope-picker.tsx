"use client";

import React from "react";
import { Folder, FileText, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScopePicker } from "../hooks/use-scope-picker";
import { ChatScopeMenu } from "./chat-scope-menu";

interface ChatScopePickerProps {
  activeScopeLabel: string;
  activeCollectionId?: string;
  activeDocumentId?: string;
  onSelectCollection: (collectionId?: string) => void;
  onSelectDocument: (documentId?: string) => void;
  onOpenUpload: () => void;
}

export function ChatScopePicker({
  activeScopeLabel,
  activeCollectionId,
  activeDocumentId,
  onSelectCollection,
  onSelectDocument,
  onOpenUpload,
}: ChatScopePickerProps) {
  const {
    isOpen,
    toggle,
    close,
    query,
    setQuery,
    containerRef,
    totalItems,
    filteredCollections,
    filteredDocuments,
  } = useScopePicker();

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200/80 dark:bg-stone-900 dark:hover:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-300 transition-colors cursor-pointer active:scale-[0.98]"
      >
        {activeDocumentId ? (
          <FileText className="h-3 w-3 text-amber-600 shrink-0" />
        ) : (
          <Folder className="h-3 w-3 text-amber-600 shrink-0" />
        )}
        <span className="truncate max-w-[220px]">{activeScopeLabel}</span>
        <ChevronDown
          className={cn(
            "h-3 w-3 text-stone-400 transition-transform duration-150",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <ChatScopeMenu
          query={query}
          onQueryChange={setQuery}
          totalItems={totalItems}
          collections={filteredCollections}
          documents={filteredDocuments}
          activeCollectionId={activeCollectionId}
          activeDocumentId={activeDocumentId}
          onSelectAll={() => {
            onSelectCollection(undefined);
            onSelectDocument(undefined);
            close();
          }}
          onSelectCollection={(id) => {
            onSelectCollection(id);
            close();
          }}
          onSelectDocument={(id) => {
            onSelectDocument(id);
            close();
          }}
          onUpload={() => {
            close();
            onOpenUpload();
          }}
        />
      )}
    </div>
  );
}
