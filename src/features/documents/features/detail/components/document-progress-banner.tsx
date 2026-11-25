"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { DocumentProgressEvent } from "../../../types";

const FRIENDLY_STAGE_LABELS: Record<string, string> = {
  starting: "Starting up...",
  downloading: "Loading your file...",
  parsing: "Reading pages and tables...",
  chunking: "Organizing sections...",
  embedding: "Making content searchable...",
  summarizing: "Writing summary...",
  completed: "Ready",
};

interface DocumentProgressBannerProps {
  liveProgress: DocumentProgressEvent | null;
  fallbackStatus: string;
  displayPercent: number;
}

export function DocumentProgressBanner({
  liveProgress,
  fallbackStatus,
  displayPercent,
}: DocumentProgressBannerProps) {
  const stageKey = liveProgress?.stage || (fallbackStatus === "processing" ? "parsing" : "starting");
  const statusLabel = FRIENDLY_STAGE_LABELS[stageKey] || "Preparing your document...";

  return (
    <div className="rounded-xl border border-amber-300/80 dark:border-amber-800/80 bg-amber-500/10 p-4 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-medium">
          <Loader2 className="h-4 w-4 animate-spin text-amber-600" />
          <span>{statusLabel}</span>
        </div>
        <span className="font-mono text-amber-700 dark:text-amber-400 font-semibold">
          {Math.round(displayPercent)}%
        </span>
      </div>

      <div className="w-full bg-amber-200/50 dark:bg-amber-950/60 rounded-full h-2 overflow-hidden">
        <div
          className="bg-amber-600 h-2 rounded-full transition-[width] duration-200 ease-out"
          style={{ width: `${Math.min(100, Math.max(5, displayPercent))}%` }}
        />
      </div>
    </div>
  );
}
