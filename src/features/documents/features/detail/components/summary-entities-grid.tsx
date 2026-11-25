"use client";

import React from "react";
import { Users, Calendar, DollarSign, Tag, FileCheck2 } from "lucide-react";

interface SummaryEntitiesGridProps {
  docType: string | null;
  parties: string[];
  dates: string[];
  financialValues: string[];
  topics: string[];
}

export function SummaryEntitiesGrid({
  docType,
  parties,
  dates,
  financialValues,
  topics,
}: SummaryEntitiesGridProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold text-stone-500 dark:text-stone-400">
          Key details
        </h4>
        {docType && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-[11px] font-medium">
            <FileCheck2 className="h-3 w-3" />
            <span>{docType}</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {parties.length > 0 && (
          <EntityCard
            icon={<Users className="h-3.5 w-3.5 text-blue-500" />}
            label="People & organizations"
            items={parties}
          />
        )}
        {dates.length > 0 && (
          <EntityCard
            icon={<Calendar className="h-3.5 w-3.5 text-amber-500" />}
            label="Important dates"
            items={dates}
          />
        )}
        {financialValues.length > 0 && (
          <EntityCard
            icon={<DollarSign className="h-3.5 w-3.5 text-emerald-500" />}
            label="Amounts & figures"
            items={financialValues}
            accent="emerald"
          />
        )}
        {topics.length > 0 && (
          <EntityCard
            icon={<Tag className="h-3.5 w-3.5 text-stone-500" />}
            label="Topics"
            items={topics}
          />
        )}
      </div>
    </div>
  );
}

function EntityCard({
  icon,
  label,
  items,
  accent = "stone",
}: {
  icon: React.ReactNode;
  label: string;
  items: string[];
  accent?: "stone" | "emerald";
}) {
  const pillClass =
    accent === "emerald"
      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40"
      : "bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200";

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-3 space-y-2">
      <span className="flex items-center gap-1.5 text-stone-500 dark:text-stone-400 font-medium">
        {icon}
        <span>{label}</span>
      </span>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, idx) => (
          <span key={idx} className={`px-2 py-0.5 rounded-md text-[11px] ${pillClass}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
