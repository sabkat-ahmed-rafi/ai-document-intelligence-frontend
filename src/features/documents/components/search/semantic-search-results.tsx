"use client";

import React from "react";
import { Sparkles, BookOpen, Layers, ExternalLink, SearchX, CheckCircle2 } from "lucide-react";
import { ChunkSearchResult, DocumentDetail } from "../../types";

interface SemanticSearchResultsProps {
  results: ChunkSearchResult[];
  isLoading: boolean;
  searchQuery: string;
  searchMode: string;
  documentsMap: Map<string, DocumentDetail>;
  onSelectDocument: (docId: string) => void;
  onClearSearch: () => void;
}

export function SemanticSearchResults({
  results,
  isLoading,
  searchQuery,
  searchMode,
  documentsMap,
  onSelectDocument,
  onClearSearch,
}: SemanticSearchResultsProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-stone-500 animate-pulse">
          <Sparkles className="h-4 w-4 text-amber-500 animate-spin" />
          <span>Searching vector space and full-text indexes...</span>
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
            No matching semantic chunks found
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-md">
            No document passages matched &ldquo;{searchQuery}&rdquo;. Try rephrasing your search, broadening keywords, or switching search modes.
          </p>
        </div>
        <button
          type="button"
          onClick={onClearSearch}
          className="text-xs font-semibold text-amber-600 dark:text-amber-500 hover:underline cursor-pointer"
        >
          Return to All Documents
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Search Meta Banner */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Sparkles className="h-3 w-3" />
          </div>
          <span className="text-xs font-medium text-stone-700 dark:text-stone-300">
            Found <strong className="text-stone-900 dark:text-stone-100">{results.length}</strong> matching chunk{results.length > 1 ? "s" : ""} via{" "}
            <span className="font-mono uppercase text-amber-700 dark:text-amber-400 font-semibold text-[11px]">
              {searchMode}
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={onClearSearch}
          className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
        >
          Clear Results
        </button>
      </div>

      {/* Results Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {results.map((item) => {
          const doc = documentsMap.get(item.document_id);
          const docTitle = doc?.title || doc?.original_filename || (item.metadata?.document_title as string) || "Document";
          const pageNum = item.metadata?.page_number ?? (item.metadata?.page_numbers as number[] | undefined)?.[0];
          const relevancePct = Math.round(item.similarity * 100);

          return (
            <div
              key={item.id}
              onClick={() => onSelectDocument(item.document_id)}
              className="group relative flex flex-col justify-between rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] p-4 shadow-2xs hover:border-amber-500/50 dark:hover:border-amber-500/40 hover:shadow-md transition-all duration-150 cursor-pointer text-left"
            >
              <div className="space-y-2.5">
                {/* Header: Document Title & Relevance Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
                      <span className="truncate">{docTitle}</span>
                      <ExternalLink className="h-3 w-3 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </h4>
                    {doc?.original_filename && (
                      <p className="text-[10px] font-mono text-stone-500 truncate">
                        {doc.original_filename}
                      </p>
                    )}
                  </div>

                  {/* Similarity / Match Score Badge */}
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 shrink-0">
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    <span>{relevancePct}% Match</span>
                  </span>
                </div>

                {/* Chunk Content Excerpt */}
                <div className="rounded-xl bg-stone-50/80 dark:bg-stone-900/40 border border-stone-200/60 dark:border-stone-800/60 p-2.5 text-xs text-stone-700 dark:text-stone-300 line-clamp-4 leading-relaxed font-sans">
                  &ldquo;{item.content}&rdquo;
                </div>
              </div>

              {/* Footer: Metadata & Ranks */}
              <div className="mt-3 pt-2.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-[10px] font-mono text-stone-500">
                <div className="flex items-center gap-2">
                  {pageNum !== undefined && (
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3 text-amber-500" />
                      <span>Page {pageNum}</span>
                    </span>
                  )}
                  {item.metadata?.chunk_index !== undefined && (
                    <span className="flex items-center gap-1">
                      <Layers className="h-3 w-3 text-stone-400" />
                      <span>Chunk #{item.metadata.chunk_index}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {item.vector_rank && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800">
                      Vec #{item.vector_rank}
                    </span>
                  )}
                  {item.keyword_rank && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800">
                      KW #{item.keyword_rank}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
