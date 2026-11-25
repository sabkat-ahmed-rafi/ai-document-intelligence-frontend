"use client";

import React, { useState } from "react";
import { Search, Sparkles, ExternalLink, Copy, Check } from "lucide-react";
import { DemoScenario } from "../types/scenario.types";
import { cn } from "@/lib/utils";

interface InspectorAnswerPaneProps {
  scenario: DemoScenario;
  activeSectionId: number | null;
  onToggleSection: (sectionId: number) => void;
}

export function InspectorAnswerPane({
  scenario,
  activeSectionId,
  onToggleSection,
}: InspectorAnswerPaneProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(scenario.answer.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#161311] p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="space-y-4">
        <div className="p-3 rounded-xl bg-stone-100/80 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800/80 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
            <Search className="h-3 w-3 text-amber-600 dark:text-amber-400" />
            <span>Question</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-stone-900 dark:text-stone-100 leading-snug">
            &ldquo;{scenario.question}&rdquo;
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-900 dark:text-stone-100">
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              Answer
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-[11px] font-normal text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-600" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
          </div>

          <div className="p-3.5 rounded-xl border border-amber-200/80 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/20 text-xs sm:text-[13px] leading-relaxed text-stone-800 dark:text-stone-200">
            {scenario.answer.text}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 block">
            Click a source to highlight it in the document:
          </span>
          <div className="flex flex-wrap gap-2">
            {scenario.answer.citations.map((cite) => {
              const isSelected = activeSectionId === cite.sectionId;
              return (
                <button
                  key={cite.id}
                  type="button"
                  onClick={() => onToggleSection(cite.sectionId)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium select-none cursor-pointer border transition-colors active:scale-[0.97]",
                    isSelected
                      ? "bg-amber-600 text-white border-amber-700 shadow-xs"
                      : "bg-white dark:bg-stone-900 border-stone-300 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400"
                  )}
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>
                    p.{cite.page} • {cite.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-stone-200 dark:border-stone-800">
          <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 block">
            Key facts extracted
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {scenario.answer.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="p-2.5 rounded-lg bg-stone-100/70 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800"
              >
                <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                  {fact.label}
                </div>
                <div className="font-semibold text-stone-900 dark:text-stone-100 text-xs truncate mt-0.5">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
