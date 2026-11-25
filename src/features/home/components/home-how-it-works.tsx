import React from "react";

const STEPS = [
  {
    step: "1",
    title: "Upload your files",
    description:
      "Drag and drop PDFs, Word documents, or images into a collection. We prepare them automatically in the background.",
  },
  {
    step: "2",
    title: "Ask in plain English",
    description:
      "Ask a question across one collection or your entire library, or generate a quick summary with key dates and figures.",
  },
  {
    step: "3",
    title: "Check the source",
    description:
      "Click any numbered citation to read the exact excerpt and page number before sharing or making a decision.",
  },
];

export function HomeHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 scroll-mt-16"
    >
      <div className="max-w-2xl space-y-3">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
          From upload to verified answer in three steps.
        </h2>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
          No complex setup. Bring your files and start asking questions right away.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STEPS.map(({ step, title, description }) => (
          <div
            key={step}
            className="p-6 rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] space-y-3"
          >
            <div className="h-8 w-8 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 flex items-center justify-center text-xs font-bold">
              {step}
            </div>
            <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">{title}</h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
