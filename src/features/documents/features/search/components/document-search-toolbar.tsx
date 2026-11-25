"use client";

import React from "react";
import { Search, Sparkles, Filter, UploadCloud, X, ArrowRight } from "lucide-react";
import { SearchMode } from "../../../types";
import { Collection } from "@/features/collections/types";
import { Button } from "@/components/ui/button";
import { SearchModeBar } from "./search-mode-bar";

interface DocumentSearchToolbarProps {
  isAiSearch: boolean;
  onToggleAiSearch: (active: boolean) => void;
  filterQuery: string;
  onFilterQueryChange: (q: string) => void;
  semanticQuery: string;
  onSemanticQueryChange: (q: string) => void;
  searchMode: SearchMode;
  onSearchModeChange: (mode: SearchMode) => void;
  onExecuteSemanticSearch: () => void;
  isSearching: boolean;
  collections: Collection[];
  selectedCollectionId: string;
  onSelectCollection: (colId: string) => void;
  totalDocsCount: number;
  onOpenUpload?: () => void;
}

export function DocumentSearchToolbar(props: DocumentSearchToolbarProps) {
  const { isAiSearch, semanticQuery, filterQuery, isSearching } = props;
  const activeQuery = isAiSearch ? semanticQuery : filterQuery;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && isAiSearch && semanticQuery.trim() && !isSearching) {
      e.preventDefault();
      props.onExecuteSemanticSearch();
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 max-w-xl">
          <div className="flex items-center p-0.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-100/90 dark:bg-stone-900/90 shrink-0 text-xs">
            <button
              type="button"
              onClick={() => props.onToggleAiSearch(false)}
              className={`px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                !isAiSearch
                  ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-2xs font-semibold"
                  : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              Filter
            </button>
            <button
              type="button"
              onClick={() => props.onToggleAiSearch(true)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                isAiSearch
                  ? "bg-white dark:bg-stone-800 text-amber-700 dark:text-amber-400 shadow-2xs font-semibold"
                  : "text-stone-500 hover:text-amber-600 dark:hover:text-amber-400"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Search content</span>
            </button>
          </div>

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
                  ? "Search inside your documents..."
                  : "Filter by file name or title..."
              }
              value={activeQuery}
              onChange={(e) =>
                isAiSearch
                  ? props.onSemanticQueryChange(e.target.value)
                  : props.onFilterQueryChange(e.target.value)
              }
              onKeyDown={handleKeyDown}
              className={`w-full rounded-xl border bg-white dark:bg-[#141210] pl-9.5 pr-8 py-2 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none transition-colors shadow-2xs ${
                isAiSearch
                  ? "border-amber-400/60 dark:border-amber-700/60 focus:ring-2 focus:ring-amber-500/20"
                  : "border-stone-300 dark:border-stone-800 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
              }`}
            />

            {activeQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() =>
                  isAiSearch ? props.onSemanticQueryChange("") : props.onFilterQueryChange("")
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {isAiSearch && (
            <Button
              size="sm"
              variant="accent"
              disabled={isSearching || !semanticQuery.trim()}
              onClick={props.onExecuteSemanticSearch}
              className="gap-1 text-xs shrink-0"
            >
              {isSearching ? <Sparkles className="h-3.5 w-3.5 animate-spin" /> : <ArrowRight className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Search</span>
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative">
            <select
              value={props.selectedCollectionId}
              onChange={(e) => props.onSelectCollection(e.target.value)}
              aria-label="Filter by collection"
              className="appearance-none rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-[#141210] pl-3 pr-8 py-2 text-xs text-stone-700 dark:text-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 shadow-2xs cursor-pointer"
            >
              <option value="">All collections ({props.totalDocsCount})</option>
              {props.collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400 pointer-events-none" />
          </div>

          {props.onOpenUpload && (
            <Button size="sm" onClick={props.onOpenUpload} className="gap-1.5 text-xs shadow-xs">
              <UploadCloud className="h-4 w-4" />
              <span>Upload</span>
            </Button>
          )}
        </div>
      </div>

      {isAiSearch && (
        <SearchModeBar searchMode={props.searchMode} onSearchModeChange={props.onSearchModeChange} />
      )}
    </div>
  );
}
