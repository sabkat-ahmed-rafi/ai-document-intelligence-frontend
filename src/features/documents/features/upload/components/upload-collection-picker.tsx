"use client";

import React from "react";
import { Folder, Plus } from "lucide-react";
import { Collection } from "@/features/collections/types";
import { Button } from "@/components/ui/button";

interface UploadCollectionPickerProps {
  collections: Collection[];
  selectedCollectionId: string;
  onSelectCollection: (id: string) => void;
  isCreating: boolean;
  onToggleCreating: (creating: boolean) => void;
  newCollectionName: string;
  onNewCollectionNameChange: (name: string) => void;
  disabled?: boolean;
}

export function UploadCollectionPicker({
  collections,
  selectedCollectionId,
  onSelectCollection,
  isCreating,
  onToggleCreating,
  newCollectionName,
  onNewCollectionNameChange,
  disabled,
}: UploadCollectionPickerProps) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300">
        Collection
      </label>

      {!isCreating ? (
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <select
              value={selectedCollectionId}
              onChange={(e) => onSelectCollection(e.target.value)}
              disabled={disabled}
              className="w-full appearance-none rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900/90 px-3.5 py-2.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
            >
              <option value="">No collection (standalone)</option>
              {collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.document_count || 0})
                </option>
              ))}
            </select>
            <Folder className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400 pointer-events-none" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onToggleCreating(true)}
            className="gap-1 text-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New</span>
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="New collection name..."
            value={newCollectionName}
            onChange={(e) => onNewCollectionNameChange(e.target.value)}
            className="flex-1 rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900/90 px-3.5 py-2.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              onToggleCreating(false);
              onNewCollectionNameChange("");
            }}
            className="text-xs"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
