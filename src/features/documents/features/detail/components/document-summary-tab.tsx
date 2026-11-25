"use client";

import React from "react";
import { Sparkles, CheckCircle2, AlertCircle, RotateCw, Loader2 } from "lucide-react";
import { DocumentDetail } from "../../../types";
import { Button } from "@/components/ui/button";
import { normalizeSummary, RawSummaryData } from "../utils/normalize-summary";
import {
  SummaryFailedState,
  SummaryPendingState,
  SummaryEmptyState,
} from "./summary-status-states";
import { SummaryEntitiesGrid } from "./summary-entities-grid";

interface DocumentSummaryTabProps {
  doc: DocumentDetail;
  summaryData: RawSummaryData | null;
  isGeneratingSummary: boolean;
  isReprocessing: boolean;
  onGenerateSummary: () => void;
  onReprocess: () => void;
}

export function DocumentSummaryTab({
  doc,
  summaryData,
  isGeneratingSummary,
  isReprocessing,
  onGenerateSummary,
  onReprocess,
}: DocumentSummaryTabProps) {
  if (doc.status === "failed") {
    return (
      <SummaryFailedState
        errorMessage={doc.error_message}
        isReprocessing={isReprocessing}
        onReprocess={onReprocess}
      />
    );
  }

  if (doc.status === "pending" || doc.status === "processing") {
    return <SummaryPendingState status={doc.status} />;
  }

  const data = normalizeSummary(doc, summaryData);

  if (!data.executiveSummaryText) {
    return (
      <SummaryEmptyState isGenerating={isGeneratingSummary} onGenerate={onGenerateSummary} />
    );
  }

  return (
    <div className="space-y-4">
      {data.isLlmError ? (
        <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/30 space-y-2.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-amber-800 dark:text-amber-300">
            <AlertCircle className="h-4 w-4" />
            <span>Summary could not be completed</span>
          </div>
          <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
            There was a temporary issue while writing the summary. You can regenerate it now.
          </p>
          <Button
            size="sm"
            variant="accent"
            onClick={onGenerateSummary}
            disabled={isGeneratingSummary}
            className="gap-1.5 text-xs"
          >
            {isGeneratingSummary ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <RotateCw className="h-3.5 w-3.5" />
                <span>Regenerate summary</span>
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4 shadow-2xs space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Summary</span>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-line">
            {data.executiveSummaryText}
          </p>
        </div>
      )}

      {data.keyTakeaways.length > 0 && (
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-4 space-y-2 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 dark:text-stone-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            <span>Key takeaways</span>
          </div>
          <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
            {data.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.hasEntities && (
        <SummaryEntitiesGrid
          docType={data.docType}
          parties={data.parties}
          dates={data.dates}
          financialValues={data.financialValues}
          topics={data.topics}
        />
      )}
    </div>
  );
}
