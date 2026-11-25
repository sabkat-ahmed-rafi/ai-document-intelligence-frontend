"use client";

import React from "react";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { DocumentDetail } from "../../../types";
import { formatBytes } from "../../../utils/file-helpers";
import { cn } from "@/lib/utils";

interface DocumentInfoTabProps {
  doc: DocumentDetail;
  formattedDate: string;
}

export function DocumentInfoTab({ doc, formattedDate }: DocumentInfoTabProps) {
  const steps = [
    {
      label: "Uploaded",
      detail: "Saved safely",
      state: "done" as const,
    },
    {
      label: "Reading content",
      detail: doc.status === "failed" ? "Interrupted" : "Text & tables",
      state:
        doc.status === "completed"
          ? ("done" as const)
          : doc.status === "failed"
          ? ("failed" as const)
          : doc.status === "processing"
          ? ("active" as const)
          : ("pending" as const),
    },
    {
      label: "Ready to search",
      detail: doc.status === "completed" ? "Available in chat" : "Waiting",
      state: doc.status === "completed" ? ("done" as const) : ("pending" as const),
    },
  ];

  return (
    <div className="space-y-4 text-xs">
      <div className="space-y-2">
        <span className="font-semibold text-stone-500 dark:text-stone-400 block">
          Preparation status
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {steps.map((step) => (
            <div
              key={step.label}
              className={cn(
                "p-3 rounded-xl border flex flex-col gap-1",
                step.state === "done"
                  ? "border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/40 dark:bg-emerald-950/20"
                  : step.state === "failed"
                  ? "border-rose-200 dark:border-rose-800/60 bg-rose-50/40 dark:bg-rose-950/20"
                  : step.state === "active"
                  ? "border-amber-200 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/20"
                  : "border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/30"
              )}
            >
              <div className="flex items-center gap-1.5 font-semibold text-stone-900 dark:text-stone-100">
                {step.state === "done" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : step.state === "failed" ? (
                  <AlertCircle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                ) : (
                  <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                )}
                <span>{step.label}</span>
              </div>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                {step.detail}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 p-4 space-y-2.5">
        <span className="font-semibold text-stone-500 dark:text-stone-400 block">
          File information
        </span>
        <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
          <div>
            <dt className="text-stone-500 dark:text-stone-400">File name</dt>
            <dd className="font-medium text-stone-900 dark:text-stone-100 truncate">
              {doc.original_filename}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500 dark:text-stone-400">File size</dt>
            <dd className="font-medium text-stone-900 dark:text-stone-100">
              {formatBytes(doc.file_size)}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500 dark:text-stone-400">Pages</dt>
            <dd className="font-medium text-stone-900 dark:text-stone-100">
              {doc.doc_metadata?.page_count ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500 dark:text-stone-400">Uploaded</dt>
            <dd className="font-medium text-stone-900 dark:text-stone-100">{formattedDate}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
