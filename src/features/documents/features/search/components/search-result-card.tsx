"use client";

import React from "react";
import { BookOpen, ExternalLink, CheckCircle2 } from "lucide-react";
import { ChunkSearchResult, DocumentDetail } from "../../../types";

interface SearchResultCardProps {
  item: ChunkSearchResult;
  doc?: DocumentDetail;
  onSelectDocument: (docId: string) => void;
}

export function SearchResultCard({ item, doc, onSelectDocument }: SearchResultCardProps) {
  const docTitle =
    doc?.title ||
    doc?.original_filename ||
    (item.metadata?.document_title as string) ||
    "Document";
  const pageNum =
    item.metadata?.page_number ??
    (item.metadata?.page_numbers as number[] | undefined)?.[0];
  const relevancePct = Math.min(100, Math.round(item.similarity * 100));

  return (
    <button
      type="button"
      onClick={() => onSelectDocument(item.document_id)}
      className="group relative flex flex-col justify-between rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] p-4 shadow-2xs hover:border-amber-500/50 dark:hover:border-amber-500/40 hover:shadow-md transition-[border-color,box-shadow,transform] duration-150 active:scale-[0.99] cursor-pointer text-left w-full"
    >
      <div className="space-y-2.5 w-full">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <span className="truncate">{docTitle}</span>
              <ExternalLink className="h-3 w-3 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </h4>
            {doc?.original_filename && doc.original_filename !== docTitle && (
              <p className="text-[11px] text-stone-500 truncate">{doc.original_filename}</p>
            )}
          </div>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 shrink-0">
            <CheckCircle2 className="h-3 w-3" />
            <span>{relevancePct}% match</span>
          </span>
        </div>

        <div className="rounded-xl bg-stone-50/80 dark:bg-stone-900/40 border border-stone-200/60 dark:border-stone-800/60 p-2.5 text-xs text-stone-700 dark:text-stone-300 line-clamp-4 leading-relaxed">
          &ldquo;{item.content}&rdquo;
        </div>
      </div>

      {pageNum !== undefined && (
        <div className="mt-3 pt-2.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center text-[11px] text-stone-500 w-full">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3 text-amber-500" />
            <span>Page {pageNum}</span>
          </span>
        </div>
      )}
    </button>
  );
}
