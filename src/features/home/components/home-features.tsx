import React from "react";
import { Layers, Search, FileCheck, Lock } from "lucide-react";

const BENEFITS = [
  {
    span: "md:col-span-7",
    icon: Layers,
    iconBg:
      "bg-amber-100 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900/50 text-amber-700 dark:text-amber-400",
    title: "Reads real documents, including tables",
    description:
      "Multi-column reports, financial tables, and long agreements stay readable so you get accurate numbers instead of jumbled text.",
  },
  {
    span: "md:col-span-5",
    icon: Search,
    iconBg:
      "bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200",
    title: "Search by meaning or exact phrase",
    description:
      "Find a clause even when you don't remember the exact wording, or match specific contract numbers and figures directly.",
  },
  {
    span: "md:col-span-5",
    icon: FileCheck,
    iconBg:
      "bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200",
    title: "Clickable page references",
    description:
      "Every answer includes numbered sources. Click any reference to inspect the original quoted passage side by side.",
  },
  {
    span: "md:col-span-7",
    icon: Lock,
    iconBg:
      "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-400",
    title: "Your files stay private",
    description:
      "Documents live inside your own account and collections. Organize projects separately and remove files whenever you want.",
  },
];

export function HomeFeatures() {
  return (
    <section
      id="benefits"
      className="py-16 sm:py-24 border-t border-stone-200/80 dark:border-stone-800 bg-[#F5F2EB]/50 dark:bg-[#0E0C0B]/60 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Built for people who read dense files every day.
          </h2>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            Stop scrolling through 100-page PDFs to find one clause or figure. Keep your files organized and check every answer against the source.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {BENEFITS.map(({ span, icon: Icon, iconBg, title, description }) => (
            <div
              key={title}
              className={`${span} rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] p-6 sm:p-8 space-y-4 shadow-xs`}
            >
              <div className={`h-10 w-10 rounded-xl border flex items-center justify-center ${iconBg}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">{title}</h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
