"use client";

import React from "react";
import { Folder, FileText, Check, Search, Layers, UploadCloud } from "lucide-react";
import { Collection } from "@/features/collections/types";
import { DocumentDetail } from "@/features/documents/types";
import { cn } from "@/lib/utils";

interface ChatScopeMenuProps {
  query: string;
  onQueryChange: (q: string) => void;
  totalItems: number;
  collections: Collection[];
  documents: DocumentDetail[];
  activeCollectionId?: string;
  activeDocumentId?: string;
  onSelectAll: () => void;
  onSelectCollection: (id: string) => void;
  onSelectDocument: (id: string) => void;
  onUpload: () => void;
}

export function ChatScopeMenu({
  query,
  onQueryChange,
  totalItems,
  collections,
  documents,
  activeCollectionId,
  activeDocumentId,
  onSelectAll,
  onSelectCollection,
  onSelectDocument,
  onUpload,
}: ChatScopeMenuProps) {
  const isAllSelected = !activeCollectionId && !activeDocumentId;

  return (
    <div
      role="listbox"
      className="absolute bottom-full left-0 mb-2 w-72 sm:w-80 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#171412] shadow-xl z-40 overflow-hidden origin-bottom-left modal-panel-enter"
    >
      {totalItems > 4 && (
        <div className="p-2 border-b border-stone-100 dark:border-stone-800">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Find a document or collection..."
              autoFocus
              className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-stone-100/80 dark:bg-stone-900 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none"
            />
          </div>
        </div>
      )}

      <div className="max-h-72 overflow-y-auto p-1.5 space-y-2 text-xs">
        <ScopeRow
          icon={<Layers className="h-3.5 w-3.5 text-amber-600 shrink-0" />}
          label="All documents"
          selected={isAllSelected}
          onClick={onSelectAll}
        />

        {collections.length > 0 && (
          <div className="space-y-0.5">
            <p className="px-2.5 pt-1 text-[10px] font-semibold text-stone-400">Collections</p>
            {collections.map((col) => (
              <ScopeRow
                key={col.id}
                icon={<Folder className="h-3.5 w-3.5 text-stone-400 shrink-0" />}
                label={col.name}
                meta={String(col.document_count || 0)}
                selected={activeCollectionId === col.id && !activeDocumentId}
                onClick={() => onSelectCollection(col.id)}
              />
            ))}
          </div>
        )}

        {documents.length > 0 && (
          <div className="space-y-0.5">
            <p className="px-2.5 pt-1 text-[10px] font-semibold text-stone-400">Documents</p>
            {documents.map((doc) => (
              <ScopeRow
                key={doc.id}
                icon={<FileText className="h-3.5 w-3.5 text-stone-400 shrink-0" />}
                label={doc.title || doc.original_filename}
                selected={activeDocumentId === doc.id}
                onClick={() => onSelectDocument(doc.id)}
              />
            ))}
          </div>
        )}

        {totalItems === 0 && (
          <button
            type="button"
            onClick={onUpload}
            className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl border border-dashed border-stone-200 dark:border-stone-800 text-stone-500 hover:text-amber-600 hover:border-amber-400 transition-colors cursor-pointer"
          >
            <UploadCloud className="h-3.5 w-3.5" />
            <span>Upload your first document</span>
          </button>
        )}
      </div>
    </div>
  );
}

function ScopeRow({
  icon,
  label,
  meta,
  selected,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  meta?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-left transition-colors cursor-pointer",
        selected
          ? "bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-semibold"
          : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/70"
      )}
    >
      <span className="flex items-center gap-2 truncate">
        {icon}
        <span className="truncate">{label}</span>
      </span>
      {selected ? (
        <Check className="h-3.5 w-3.5 text-amber-600 shrink-0" />
      ) : meta ? (
        <span className="text-[10px] text-stone-400 shrink-0">{meta}</span>
      ) : null}
    </button>
  );
}
