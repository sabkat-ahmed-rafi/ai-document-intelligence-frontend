"use client";

import React, { useState } from "react";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_SCENARIOS } from "../data/demo-scenarios";
import { InspectorSourcePane } from "./inspector-source-pane";
import { InspectorAnswerPane } from "./inspector-answer-pane";

export function DocumentInspector() {
  const [activeScenarioId, setActiveScenarioId] = useState(DEMO_SCENARIOS[0].id);
  const [activeSectionId, setActiveSectionId] = useState<number | null>(
    DEMO_SCENARIOS[0].answer.citations[0]?.sectionId ?? null
  );

  const scenario =
    DEMO_SCENARIOS.find((s) => s.id === activeScenarioId) ?? DEMO_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setActiveScenarioId(id);
    const next = DEMO_SCENARIOS.find((s) => s.id === id);
    setActiveSectionId(next?.answer.citations[0]?.sectionId ?? null);
  };

  const handleToggleSection = (sectionId: number) => {
    setActiveSectionId((prev) => (prev === sectionId ? null : sectionId));
  };

  return (
    <div className="w-full rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-[#FAF8F5]/80 dark:bg-[#12100E]/90 p-3 sm:p-5 shadow-xl shadow-stone-900/5 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-stone-200/60 dark:bg-stone-900/90 border border-stone-300/70 dark:border-stone-800">
          {DEMO_SCENARIOS.map((s) => {
            const isActive = s.id === activeScenarioId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScenario(s.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg select-none cursor-pointer transition-colors active:scale-[0.98]",
                  isActive
                    ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs border border-stone-200/80 dark:border-stone-700"
                    : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                )}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{s.category}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-stone-500 dark:text-stone-400">
          Interactive example — click a source button to highlight it
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <InspectorSourcePane scenario={scenario} activeSectionId={activeSectionId} />
        <InspectorAnswerPane
          scenario={scenario}
          activeSectionId={activeSectionId}
          onToggleSection={handleToggleSection}
        />
      </div>
    </div>
  );
}
