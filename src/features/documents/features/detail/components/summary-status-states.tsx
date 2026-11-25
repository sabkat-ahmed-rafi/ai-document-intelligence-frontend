"use client";

import React from "react";
import { AlertCircle, Clock, RotateCw, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SummaryFailedState({
  errorMessage,
  isReprocessing,
  onReprocess,
}: {
  errorMessage?: string | null;
  isReprocessing: boolean;
  onReprocess: () => void;
}) {
  return (
    <div className="p-6 rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 text-center space-y-3">
      <div className="h-10 w-10 rounded-xl bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
        <AlertCircle className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <h4 className="text-sm font-semibold text-rose-900 dark:text-rose-200">
          Could not prepare this document
        </h4>
        <p className="text-xs text-rose-700 dark:text-rose-400 max-w-md mx-auto leading-relaxed">
          {errorMessage || "Something went wrong while reading this file. Try processing it again."}
        </p>
      </div>
      <Button
        size="sm"
        variant="danger"
        onClick={onReprocess}
        disabled={isReprocessing}
        className="gap-1.5 text-xs"
      >
        <RotateCw className={`h-3.5 w-3.5 ${isReprocessing ? "animate-spin" : ""}`} />
        <span>Try again</span>
      </Button>
    </div>
  );
}

export function SummaryPendingState({ status }: { status: "pending" | "processing" }) {
  return (
    <div className="p-6 rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 text-center space-y-2">
      <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400 mx-auto" />
      <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
        {status === "pending" ? "Waiting to start" : "Reading your document"}
      </h4>
      <p className="text-xs text-stone-600 dark:text-stone-400 max-w-sm mx-auto">
        Your summary and key details will appear here automatically once the file is ready.
      </p>
    </div>
  );
}

export function SummaryEmptyState({
  isGenerating,
  onGenerate,
}: {
  isGenerating: boolean;
  onGenerate: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-xl border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-stone-900/40 space-y-3">
      <Sparkles className="h-7 w-7 text-stone-400" />
      <div>
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          No summary yet
        </h4>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm">
          Generate a quick overview with key takeaways, dates, people, and amounts from this file.
        </p>
      </div>
      <Button size="sm" onClick={onGenerate} disabled={isGenerating} className="gap-2 text-xs">
        {isGenerating ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5" />
            <span>Generate summary</span>
          </>
        )}
      </Button>
    </div>
  );
}
