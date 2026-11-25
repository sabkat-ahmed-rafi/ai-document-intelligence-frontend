"use client";

import React from "react";
import { Check } from "lucide-react";
import { DemoScenario } from "../types/scenario.types";
import { cn } from "@/lib/utils";

interface InspectorSourcePaneProps {
  scenario: DemoScenario;
  activeSectionId: number | null;
}

export function InspectorSourcePane({ scenario, activeSectionId }: InspectorSourcePaneProps) {
  return (
    <div className="lg:col-span-7 flex flex-col rounded-xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#161311] overflow-hidden shadow-2xs">
      <div className="px-4 py-2.5 bg-stone-100/70 dark:bg-stone-900/70 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs">
        <span className="font-medium text-stone-700 dark:text-stone-300 truncate">
          {scenario.filename}
        </span>
        <span className="text-stone-500 dark:text-stone-400 shrink-0 ml-2">
          {scenario.pages} pages
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200 max-h-[440px] overflow-y-auto">
        <div className="font-bold text-xs tracking-wide text-stone-500 dark:text-stone-400 border-b border-stone-200/80 dark:border-stone-800 pb-1">
          {scenario.document.heading}
        </div>
        <div className="font-semibold text-xs text-stone-700 dark:text-stone-300">
          {scenario.document.subheading}
        </div>

        {scenario.document.paragraphs.map((p) => {
          const isTargeted = activeSectionId === p.sectionId;
          return (
            <div
              key={p.sectionId}
              className={cn(
                "relative p-3 rounded-lg border transition-[background-color,border-color,box-shadow] duration-200",
                isTargeted
                  ? "bg-amber-100/70 dark:bg-amber-950/40 border-amber-500/80 shadow-xs ring-2 ring-amber-400/20"
                  : p.highlight
                  ? "bg-stone-100/80 dark:bg-stone-900/50 border-stone-300/70 dark:border-stone-800"
                  : "bg-transparent border-transparent"
              )}
            >
              <div className="flex items-center justify-between pb-1.5 text-[11px] font-medium">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-md",
                    isTargeted
                      ? "bg-amber-600 text-white"
                      : "bg-stone-200/80 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
                  )}
                >
                  {p.label}
                </span>
                {isTargeted && (
                  <span className="text-amber-700 dark:text-amber-300 flex items-center gap-1">
                    <Check className="h-3 w-3" /> Referenced passage
                  </span>
                )}
              </div>
              <p className="text-[13px] leading-relaxed text-stone-800 dark:text-stone-200">
                {p.text}
              </p>
            </div>
          );
        })}

        {scenario.document.table && (
          <div className="mt-3 overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800 text-xs">
            <table className="w-full text-left">
              <thead className="bg-stone-100 dark:bg-stone-900/90 text-stone-700 dark:text-stone-300 font-semibold border-b border-stone-200 dark:border-stone-800">
                <tr>
                  {scenario.document.table.headers.map((h) => (
                    <th key={h} className="py-2 px-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
                {scenario.document.table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2 px-3">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
