"use client";

import React from "react";
import { Folder } from "lucide-react";
import { Collection } from "@/features/collections/types";
import { cn } from "@/lib/utils";

interface SidebarCollectionsProps {
  collections: Collection[];
  activeCollectionId?: string;
  onSelectCollection: (collectionId?: string) => void;
}

export function SidebarCollections({
  collections,
  activeCollectionId,
  onSelectCollection,
}: SidebarCollectionsProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between px-2 text-[11px] font-medium text-stone-400 dark:text-stone-500">
        <span>Document scope</span>
        <span>{collections.length}</span>
      </div>

      <div className="space-y-0.5">
        <button
          type="button"
          onClick={() => onSelectCollection(undefined)}
          className={cn(
            "flex items-center justify-between w-full px-2.5 py-1.5 rounded-xl transition-colors text-left cursor-pointer",
            !activeCollectionId
              ? "bg-amber-100/70 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-semibold"
              : "text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-900"
          )}
        >
          <span className="flex items-center gap-2 truncate">
            <Folder className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span className="truncate">All documents</span>
          </span>
        </button>

        {collections.map((col) => (
          <button
            key={col.id}
            type="button"
            onClick={() => onSelectCollection(col.id)}
            className={cn(
              "flex items-center justify-between w-full px-2.5 py-1.5 rounded-xl transition-colors text-left cursor-pointer",
              activeCollectionId === col.id
                ? "bg-amber-100/70 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-semibold"
                : "text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-900"
            )}
          >
            <span className="flex items-center gap-2 truncate">
              <Folder className="h-3.5 w-3.5 shrink-0 text-stone-400" />
              <span className="truncate">{col.name}</span>
            </span>
            <span className="text-[11px] text-stone-400 dark:text-stone-500 shrink-0">
              {col.document_count || 0}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
