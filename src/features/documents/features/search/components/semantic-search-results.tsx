"use client";

import React from "react";
import { Sparkles, SearchX } from "lucide-react";
import { ChunkSearchResult, DocumentDetail } from "../../../types";
import { SearchResultCard } from "./search-result-card";

interface SemanticSearchResultsProps {
  results: ChunkSearchResult[];
  isLoading: boolean;
  searchQuery: string;
  documentsMap: Map<string, DocumentDetail>;
  onSelectDocument: (docId: string) => void;
  onClearSearch: () => void;
}

export function SemanticSearchResults({
  results,
  isLoading,
  searchQuery,
  documentsMap,
  onSelectDocument,
  onClearSearch,
}: SemanticSearchResultsProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <Sparkles className="h-4 w-4 text-amber-500 animate-spin" />
          <span>Searching inside your documents...</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-36 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-[#141210]/60 p-4 animate-pulse space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="h-4 w-1/3 bg-stone-200 dark:bg-stone-800 rounded" />
                <div className="h-4 w-16 bg-stone-200 dark:bg-stone-800 rounded-full" />
              </div>
              <div className="space-y-1.5">
                <div className="h-3 w-full bg-stone-100 dark:bg-stone-800/80 rounded" />
                <div className="h-3 w-5/6 bg-stone-100 dark:bg-stone-800/80 rounded" />
                <div className="h-3 w-2/3 bg-stone-100 dark:bg-stone-800/80 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-stone-300 dark:border-stone-800 bg-white/40 dark:bg-[#141210]/40 space-y-3">
        <div className="h-12 w-12 rounded-2xl bg-amber-100/70 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
          <SearchX className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
            No matching passages found
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-md">
            Nothing in your documents matched &ldquo;{searchQuery}&rdquo;. Try rephrasing or switching match modes.
          </p>
        </div>
        <button
          type="button"
          onClick={onClearSearch}
          className="text-xs font-semibold text-amber-600 dark:text-amber-500 hover:underline cursor-pointer"
        >
          Back to all documents
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Sparkles className="h-3 w-3" />
          </div>
          <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
            Found <strong className="text-stone-900 dark:text-stone-100">{results.length}</strong>{" "}
            matching {results.length === 1 ? "passage" : "passages"}
          </span>
        </div>
        <button
          type="button"
          onClick={onClearSearch}
          className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
        >
          Clear results
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {results.map((item) => (
          <SearchResultCard
            key={item.id}
            item={item}
            doc={documentsMap.get(item.document_id)}
            onSelectDocument={onSelectDocument}
          />
        ))}
      </div>
    </div>
  );
}
