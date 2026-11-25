"use client";

import React from "react";
import { SearchMode } from "../../../types";

const MODE_LABELS: { mode: SearchMode; label: string }[] = [
  { mode: "hybrid", label: "Smart" },
  { mode: "vector", label: "Meaning" },
  { mode: "keyword", label: "Exact words" },
];

interface SearchModeBarProps {
  searchMode: SearchMode;
  onSearchModeChange: (mode: SearchMode) => void;
}

export function SearchModeBar({ searchMode, onSearchModeChange }: SearchModeBarProps) {
  return (
    <div className="flex items-center justify-between px-1 py-1 text-xs text-stone-500">
      <div className="flex items-center gap-1.5">
        <span className="text-stone-400">Match by:</span>
        {MODE_LABELS.map(({ mode, label }) => (
          <button
            key={mode}
            type="button"
            onClick={() => onSearchModeChange(mode)}
            className={`px-2.5 py-0.5 rounded-md text-xs transition-colors cursor-pointer ${
              searchMode === mode
                ? "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 font-semibold border border-amber-300/80 dark:border-amber-800"
                : "text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <span className="hidden md:inline text-stone-400 text-[11px]">
        Press{" "}
        <kbd className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 font-mono text-[10px]">
          Enter
        </kbd>{" "}
        to search
      </span>
    </div>
  );
}
