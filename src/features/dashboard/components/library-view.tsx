"use client";

import React from "react";
import { FolderOpen, FileText, MessageSquare } from "lucide-react";
import { CollectionsList } from "@/features/collections/components/collections-list";
import { Collection } from "@/features/collections/types";
import { DocumentList } from "@/features/documents/components/document-list";
import { Button } from "@/components/ui/button";

interface LibraryViewProps {
  collectionsCount: number;
  totalDocuments: number;
  totalThreads: number;
  activeCollectionId?: string;
  onSelectCollection: (col: Collection) => void;
  onClearCollectionFilter: () => void;
  onOpenUploadDocument: () => void;
}

export function LibraryView({
  collectionsCount,
  totalDocuments,
  totalThreads,
  activeCollectionId,
  onSelectCollection,
  onClearCollectionFilter,
  onOpenUploadDocument,
}: LibraryViewProps) {
  const stats = [
    {
      label: "Collections",
      value: collectionsCount,
      icon: FolderOpen,
      iconStyle: "bg-amber-100/70 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400",
    },
    {
      label: "Documents",
      value: totalDocuments,
      icon: FileText,
      iconStyle: "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300",
    },
    {
      label: "Conversations",
      value: totalThreads,
      icon: MessageSquare,
      iconStyle: "bg-emerald-100/70 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400",
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 max-w-7xl w-full mx-auto">
      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
          Your library
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
          Organize files into collections, search inside documents, and read quick summaries.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, iconStyle }) => (
          <div
            key={label}
            className="p-4 rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] shadow-xs flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">{label}</p>
              <p className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">{value}</p>
            </div>
            <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${iconStyle}`}>
              <Icon className="h-4 w-4" />
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              Collections
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Group related files to focus your questions and search results.
            </p>
          </div>
          {activeCollectionId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearCollectionFilter}
              className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
            >
              Clear filter
            </Button>
          )}
        </div>

        <CollectionsList onSelectCollection={onSelectCollection} />
      </section>

      <section className="space-y-4 pt-4 border-t border-stone-200/80 dark:border-stone-800/80">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            Documents
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Click any document to view its summary, key details, or download the original file.
          </p>
        </div>

        <DocumentList
          initialCollectionId={activeCollectionId}
          onOpenUpload={onOpenUploadDocument}
          showUploadButton={false}
        />
      </section>
    </div>
  );
}
