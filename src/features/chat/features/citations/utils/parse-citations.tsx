"use client";

import React from "react";
import { CitationSource } from "../../../types";
import { cn } from "@/lib/utils";

/**
 * Replaces inline `[1]` or `[Source 1]` markers with clickable citation pills.
 */
export function renderContentWithCitations(
  content: string,
  citations: CitationSource[] | null | undefined,
  onSelectCitation?: (citation: CitationSource) => void
): React.ReactNode[] {
  const citationRegex = /\[(Source\s*)?(\d+)\]/gi;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = citationRegex.exec(content)) !== null) {
    const matchStart = match.index;
    const matchEnd = citationRegex.lastIndex;

    if (matchStart > lastIndex) {
      parts.push(content.substring(lastIndex, matchStart));
    }

    const sourceNum = parseInt(match[2], 10);
    const citation = citations?.find((c) => c.source_number === sourceNum);

    parts.push(
      <button
        key={`cite-${matchStart}`}
        type="button"
        onClick={() => citation && onSelectCitation?.(citation)}
        className={cn(
          "inline-flex items-center px-1.5 py-0.2 mx-0.5 rounded text-[11px] font-semibold align-baseline transition-colors cursor-pointer",
          citation
            ? "bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800/80 hover:bg-amber-200 dark:hover:bg-amber-900 active:scale-95"
            : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
        )}
        title={citation ? `View source: ${citation.document_title}` : "Source reference"}
      >
        [{sourceNum}]
      </button>
    );

    lastIndex = matchEnd;
  }

  if (lastIndex < content.length) {
    parts.push(content.substring(lastIndex));
  }

  return parts;
}
