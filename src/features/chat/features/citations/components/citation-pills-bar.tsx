"use client";

import React from "react";
import { CitationSource } from "../../../types";

interface CitationPillsBarProps {
  citations: CitationSource[];
  onSelectCitation?: (citation: CitationSource) => void;
}

export function CitationPillsBar({ citations, onSelectCitation }: CitationPillsBarProps) {
  if (!citations.length) return null;

  return (
    <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 space-y-1.5">
      <span className="text-[11px] font-medium text-stone-400 block">
        Sources ({citations.length})
      </span>
      <div className="flex flex-wrap gap-1.5">
        {citations.map((cite) => (
          <button
            key={cite.source_number}
            type="button"
            onClick={() => onSelectCitation?.(cite)}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg border border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-stone-900/90 hover:border-amber-400 dark:hover:border-amber-600 text-[11px] text-stone-700 dark:text-stone-300 transition-colors shadow-2xs active:scale-[0.98] cursor-pointer"
          >
            <span className="h-4 w-4 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 flex items-center justify-center text-[10px] font-bold">
              {cite.source_number}
            </span>
            <span className="truncate max-w-[160px] font-medium">
              {cite.document_title}
            </span>
            {cite.page_number && (
              <span className="text-stone-400 text-[10px]">p.{cite.page_number}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
