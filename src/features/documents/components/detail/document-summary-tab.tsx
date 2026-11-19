"use client";

import React from "react";
import {
  Sparkles,
  Users,
  Calendar,
  DollarSign,
  Tag,
  Loader2,
  AlertCircle,
  RotateCw,
  Clock,
  CheckCircle2,
  FileCheck2,
} from "lucide-react";
import { DocumentDetail, DocumentSummaryObject } from "../../types";
import { Button } from "@/components/ui/button";

interface SummaryData {
  title?: string;
  summary?: string | DocumentSummaryObject | null;
  entities?: {
    parties?: string[];
    dates?: string[];
    key_dates?: string[];
    monetary_amounts?: string[];
    financial_values?: string[];
    topics?: string[];
    document_type?: string;
    classification?: string;
    [key: string]: unknown;
  };
}

interface DocumentSummaryTabProps {
  doc: DocumentDetail;
  summaryData: SummaryData | null;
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
      <div className="p-6 rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 text-center space-y-3">
        <div className="h-10 w-10 rounded-xl bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-semibold text-rose-900 dark:text-rose-200">
            Document Processing Failed
          </h4>
          <p className="text-xs text-rose-700 dark:text-rose-400 max-w-md mx-auto leading-relaxed font-mono">
            {doc.error_message ||
              "The background AI worker encountered an error while parsing the layout or generating embeddings."}
          </p>
        </div>
        <div className="pt-2">
          <Button
            size="sm"
            onClick={onReprocess}
            disabled={isReprocessing}
            className="gap-1.5 text-xs bg-rose-600 hover:bg-rose-500 text-white"
          >
            <RotateCw className={`h-3.5 w-3.5 ${isReprocessing ? "animate-spin" : ""}`} />
            <span>Retry Processing</span>
          </Button>
        </div>
      </div>
    );
  }

  if (doc.status === "pending" || doc.status === "processing") {
    return (
      <div className="p-6 rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 text-center space-y-2">
        <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400 mx-auto" />
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          {doc.status === "pending" ? "Queued in Background" : "Analyzing Layout & Vectors"}
        </h4>
        <p className="text-xs text-stone-600 dark:text-stone-400 max-w-sm mx-auto">
          Layout parsing and vector indexing are running in the background. AI summary and citations will be available as soon as processing completes.
        </p>
      </div>
    );
  }

  // Safely extract string summary and structured catalog from object or string
  const summaryObj =
    typeof summaryData?.summary === "object" && summaryData?.summary !== null
      ? summaryData.summary
      : null;

  const executiveSummaryText =
    typeof summaryData?.summary === "string"
      ? summaryData.summary
      : summaryObj?.executive_summary || "";

  const keyTakeaways = Array.isArray(summaryObj?.key_takeaways)
    ? summaryObj.key_takeaways
    : [];

  const rawEntities =
    (summaryObj?.entities as Record<string, unknown> | undefined) ||
    (summaryData?.entities as Record<string, unknown> | undefined) ||
    (doc.doc_metadata?.entities as Record<string, unknown> | undefined) ||
    {};

  const parties = Array.isArray(rawEntities.parties) ? (rawEntities.parties as string[]) : [];
  const dates = Array.isArray(rawEntities.dates)
    ? (rawEntities.dates as string[])
    : Array.isArray(rawEntities.key_dates)
    ? (rawEntities.key_dates as string[])
    : [];
  const financialValues = Array.isArray(rawEntities.monetary_amounts)
    ? (rawEntities.monetary_amounts as string[])
    : Array.isArray(rawEntities.financial_values)
    ? (rawEntities.financial_values as string[])
    : [];
  const topics = Array.isArray(rawEntities.topics) ? (rawEntities.topics as string[]) : [];
  const docType =
    typeof rawEntities.document_type === "string"
      ? (rawEntities.document_type as string)
      : typeof rawEntities.classification === "string"
      ? (rawEntities.classification as string)
      : null;

  const hasEntities =
    parties.length > 0 ||
    dates.length > 0 ||
    financialValues.length > 0 ||
    topics.length > 0 ||
    Boolean(docType);

  const isLlmError =
    executiveSummaryText.toLowerCase().includes("encountered an error") ||
    executiveSummaryText.toLowerCase().includes("error code:");

  if (executiveSummaryText) {
    return (
      <div className="space-y-4">
        {/* If the summary recorded an LLM generation error */}
        {isLlmError ? (
          <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/30 space-y-2.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold font-mono text-amber-800 dark:text-amber-300">
              <AlertCircle className="h-4 w-4" />
              <span>Summary Generation Notice</span>
            </div>
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-sans">
              The AI summarizer encountered an issue during synthesis. You can re-trigger summary generation at any time.
            </p>
            <Button
              size="sm"
              onClick={onGenerateSummary}
              disabled={isGeneratingSummary}
              className="gap-1.5 text-xs bg-amber-600 hover:bg-amber-500 text-white"
            >
              {isGeneratingSummary ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Regenerate Summary</span>
                </>
              )}
            </Button>
          </div>
        ) : (
          /* Executive Summary Card */
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono text-amber-700 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Executive Summary</span>
              </div>
              {summaryObj?.model && (
                <span className="text-[10px] font-mono text-stone-400">
                  {summaryObj.model}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-line">
              {executiveSummaryText}
            </p>
          </div>
        )}

        {/* Key Takeaways */}
        {keyTakeaways.length > 0 && (
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-4 space-y-2 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono text-stone-800 dark:text-stone-200">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>Key Takeaways</span>
            </div>
            <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
              {keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Extracted Structured Entities */}
        {hasEntities && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">
                Extracted Structured Catalog
              </h4>
              {docType && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 font-mono text-[10px]">
                  <FileCheck2 className="h-3 w-3" />
                  <span>{docType}</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {parties.length > 0 && (
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-3 space-y-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-stone-500 dark:text-stone-400">
                    <Users className="h-3.5 w-3.5 text-blue-500" /> Parties Involved
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {parties.map((p, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-mono text-[11px]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {dates.length > 0 && (
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-3 space-y-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-stone-500 dark:text-stone-400">
                    <Calendar className="h-3.5 w-3.5 text-amber-500" /> Key Dates
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {dates.map((d, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-mono text-[11px]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {financialValues.length > 0 && (
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-3 space-y-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-stone-500 dark:text-stone-400">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-500" /> Financial Values
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {financialValues.map((v, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40 font-mono text-[11px]"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {topics.length > 0 && (
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-3 space-y-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-stone-500 dark:text-stone-400">
                    <Tag className="h-3.5 w-3.5 text-violet-500" /> Topics & Domain
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {topics.map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-mono text-[11px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Not yet generated
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-xl border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-stone-900/40 space-y-3">
      <Sparkles className="h-7 w-7 text-stone-400" />
      <div>
        <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Executive Summary Not Generated Yet
        </h4>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm">
          Extract key clauses, entities, parties, and synthesized executive takeaways from parsed chunks.
        </p>
      </div>
      <Button
        size="sm"
        onClick={onGenerateSummary}
        disabled={isGeneratingSummary}
        className="gap-2 text-xs"
      >
        {isGeneratingSummary ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Synthesizing...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5" />
            <span>Generate Summary</span>
          </>
        )}
      </Button>
    </div>
  );
}
