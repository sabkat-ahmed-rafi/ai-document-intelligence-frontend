"use client";

import React from "react";
import { Search, Sparkles, Filter, UploadCloud, X, ArrowRight } from "lucide-react";
import { SearchMode } from "../../types";
import { Collection } from "@/features/collections";
import { Button } from "@/components/ui/button";

interface DocumentSearchToolbarProps {
  // Mode
  isAiSearch: boolean;
  onToggleAiSearch: (active: boolean) => void;

  // Filter mode
  filterQuery: string;
  onFilterQueryChange: (q: string) => void;

  // AI Semantic search mode
  semanticQuery: string;
  onSemanticQueryChange: (q: string) => void;
  searchMode: SearchMode;
  onSearchModeChange: (mode: SearchMode) => void;
  onExecuteSemanticSearch: () => void;
  isSearching: boolean;

  // Collections & Upload
  collections: Collection[];
  selectedCollectionId: string;
  onSelectCollection: (colId: string) => void;
  totalDocsCount: number;
  onOpenUpload: () => void;
}

export function DocumentSearchToolbar({
  isAiSearch,
  onToggleAiSearch,
  filterQuery,
  onFilterQueryChange,
  semanticQuery,
  onSemanticQueryChange,
  searchMode,
  onSearchModeChange,
  onExecuteSemanticSearch,
  isSearching,
  collections,
  selectedCollectionId,
  onSelectCollection,
  totalDocsCount,
  onOpenUpload,
}: DocumentSearchToolbarProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && isAiSearch && semanticQuery.trim() && !isSearching) {
      e.preventDefault();
      onExecuteSemanticSearch();
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Left: Search Bar & AI Toggle */}
        <div className="flex items-center gap-2 flex-1 max-w-xl">
          {/* Search Mode Pill Switcher */}
          <div className="flex items-center p-0.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-100/90 dark:bg-stone-900/90 shrink-0 text-xs">
            <button
              type="button"
              onClick={() => onToggleAiSearch(false)}
              className={`px-2.5 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                !isAiSearch
                  ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-2xs font-semibold"
                  : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              Filter
            </button>
            <button
              type="button"
              onClick={() => onToggleAiSearch(true)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                isAiSearch
                  ? "bg-white dark:bg-stone-800 text-amber-700 dark:text-amber-400 shadow-2xs font-semibold"
                  : "text-stone-500 hover:text-amber-600 dark:hover:text-amber-400"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Search</span>
            </button>
          </div>

          {/* Search Input Box */}
          <div className="relative flex-1">
            {isAiSearch ? (
              <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-amber-500 z-10 pointer-events-none" />
            ) : (
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 z-10 pointer-events-none" />
            )}

            <input
              type="text"
              placeholder={
                isAiSearch
                  ? "Search meaning across all files (e.g. 'penalty clause', 'net margin')..."
                  : "Filter documents by title or filename..."
              }
              value={isAiSearch ? semanticQuery : filterQuery}
              onChange={(e) =>
                isAiSearch
                  ? onSemanticQueryChange(e.target.value)
                  : onFilterQueryChange(e.target.value)
              }
              onKeyDown={handleKeyDown}
              className={`w-full rounded-xl border bg-white dark:bg-[#141210] pl-9.5 pr-8 py-2 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none transition-colors shadow-2xs ${
                isAiSearch
                  ? "border-amber-400/60 dark:border-amber-700/60 focus:ring-2 focus:ring-amber-500/20"
                  : "border-stone-300 dark:border-stone-800 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
              }`}
            />

            {(isAiSearch ? semanticQuery : filterQuery) && (
              <button
                type="button"
                onClick={() =>
                  isAiSearch ? onSemanticQueryChange("") : onFilterQueryChange("")
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* AI Search Submit Button (When AI search active) */}
          {isAiSearch && (
            <Button
              size="sm"
              disabled={isSearching || !semanticQuery.trim()}
              onClick={onExecuteSemanticSearch}
              className="gap-1 text-xs shrink-0 bg-amber-600 hover:bg-amber-500 text-white shadow-2xs"
            >
              {isSearching ? (
                <Sparkles className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Search</span>
            </Button>
          )}
        </div>

        {/* Right: Collection Selector & Upload Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative">
            <select
              value={selectedCollectionId}
              onChange={(e) => onSelectCollection(e.target.value)}
              className="appearance-none rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-[#141210] pl-3 pr-8 py-2 text-xs text-stone-700 dark:text-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 shadow-2xs cursor-pointer"
            >
              <option value="">All Collections ({totalDocsCount})</option>
              {collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400 pointer-events-none" />
          </div>

          <Button
            size="sm"
            onClick={onOpenUpload}
            className="gap-1.5 text-xs shadow-xs"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Upload Document</span>
          </Button>
        </div>
      </div>

      {/* Sub-bar for AI Algorithm Selection when AI Search is Enabled */}
      {isAiSearch && (
        <div className="flex items-center justify-between px-1 py-1 text-[11px] font-mono text-stone-500">
          <div className="flex items-center gap-1.5">
            <span className="text-stone-400">Algorithm:</span>
            {(["hybrid", "vector", "keyword"] as SearchMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onSearchModeChange(mode)}
                className={`px-2 py-0.5 rounded-md uppercase text-[10px] transition-colors cursor-pointer ${
                  searchMode === mode
                    ? "bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 font-bold border border-amber-300/80 dark:border-amber-800"
                    : "text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                }`}
              >
                {mode === "hybrid" ? "Hybrid (RRF)" : mode === "vector" ? "Vector (HNSW)" : "Keyword (BM25)"}
              </button>
            ))}
          </div>

          <span className="hidden md:inline text-stone-400">
            Press <kbd className="px-1 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700">Enter</kbd> to search
          </span>
        </div>
      )}
    </div>
  );
}
