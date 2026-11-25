"use client";

import React from "react";
import { FileText, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DocumentListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="h-28 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-[#141210]/60 p-4 animate-pulse flex flex-col justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-stone-200 dark:bg-stone-800" />
            <div className="space-y-1.5 flex-1">
              <div className="h-3.5 w-2/3 bg-stone-200 dark:bg-stone-800 rounded-md" />
              <div className="h-2.5 w-1/3 bg-stone-100 dark:bg-stone-800/60 rounded-md" />
            </div>
          </div>
          <div className="h-4 w-1/4 bg-stone-100 dark:bg-stone-800 rounded-md" />
        </div>
      ))}
    </div>
  );
}

export function DocumentListEmpty({
  searchQuery,
  onOpenUpload,
}: {
  searchQuery: string;
  onOpenUpload: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-stone-300 dark:border-stone-800 bg-white/40 dark:bg-[#141210]/40 space-y-3">
      <div className="h-12 w-12 rounded-2xl bg-amber-100/70 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
        <FileText className="h-6 w-6" />
      </div>
      <div>
        <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
          {searchQuery ? "No matching documents" : "No documents yet"}
        </h3>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm">
          {searchQuery
            ? `Nothing matched "${searchQuery}". Clear your filter to see all documents.`
            : "Upload PDFs, contracts, or reports to search them and ask questions in chat."}
        </p>
      </div>
      {!searchQuery && (
        <Button size="sm" onClick={onOpenUpload} className="gap-1.5 text-xs shadow-xs">
          <UploadCloud className="h-4 w-4" />
          <span>Upload document</span>
        </Button>
      )}
    </div>
  );
}
