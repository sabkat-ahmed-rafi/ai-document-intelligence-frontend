"use client";

import React, { DragEvent, useState } from "react";
import { ArrowRight, UploadCloud, Folder, BarChart3, Scale, ShieldCheck, FileSearch } from "lucide-react";
import { cn } from "@/lib/utils";

const PROMPT_STARTERS = [
  {
    icon: BarChart3,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    title: "Summarize key highlights",
    prompt: "Summarize the main metrics, key changes, and risks across these documents.",
  },
  {
    icon: Scale,
    iconColor: "text-amber-600 dark:text-amber-400",
    title: "Check contract terms",
    prompt: "List the termination notice periods, renewal terms, and any penalty fees.",
  },
  {
    icon: ShieldCheck,
    iconColor: "text-blue-600 dark:text-blue-400",
    title: "Find compliance notes",
    prompt: "What compliance requirements, exceptions, or audit notes are mentioned?",
  },
  {
    icon: FileSearch,
    iconColor: "text-stone-600 dark:text-stone-300",
    title: "Compare across files",
    prompt: "Compare the timelines, deliverables, and costs across the uploaded files.",
  },
];

interface ChatWelcomeCanvasProps {
  onSelectPrompt: (prompt: string) => void;
  activeCollectionName?: string;
  onOpenUpload: () => void;
  onFileDrop: (files: File[]) => void;
}

export function ChatWelcomeCanvas({
  onSelectPrompt,
  activeCollectionName,
  onOpenUpload,
  onFileDrop,
}: ChatWelcomeCanvasProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      onFileDrop(Array.from(e.dataTransfer.files));
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex-1 flex flex-col items-center justify-center max-w-3xl w-full mx-auto px-4 py-8 text-center space-y-8 transition-colors duration-200",
        isDragging && "bg-amber-500/5 rounded-3xl outline-2 outline-dashed outline-amber-500"
      )}
    >
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-stone-200/90 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 shadow-2xs text-xs text-stone-600 dark:text-stone-300">
          <Folder className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <span>Searching in:</span>
          <span className="font-semibold text-stone-900 dark:text-stone-100">
            {activeCollectionName || "All documents"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
          What would you like to know?
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto leading-relaxed">
          Ask anything about your files. Every answer links back to the exact page it came from.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-left">
        {PROMPT_STARTERS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectPrompt(item.prompt)}
              className="group flex flex-col justify-between p-4 rounded-2xl border border-stone-200/90 dark:border-stone-800/90 bg-white dark:bg-[#141210] hover:border-amber-400/80 dark:hover:border-amber-600/80 hover:shadow-md transition-[border-color,box-shadow,transform] duration-150 active:scale-[0.98] cursor-pointer"
            >
              <div className="flex items-center justify-between w-full mb-2">
                <div className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800/80">
                  <Icon className={cn("h-4 w-4", item.iconColor)} />
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {item.title}
                </h3>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-2 mt-1 leading-snug">
                  {item.prompt}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onOpenUpload}
        className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-dashed border-stone-300 dark:border-stone-800 bg-white/50 dark:bg-stone-900/30 hover:border-amber-500/70 hover:bg-white dark:hover:bg-stone-900/70 transition-colors cursor-pointer text-xs text-left"
      >
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-amber-100/70 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
            <UploadCloud className="h-4 w-4" />
          </div>
          <div>
            <p className="font-semibold text-stone-900 dark:text-stone-100">
              Drop files here or upload a document
            </p>
            <p className="text-[11px] text-stone-500">
              PDF, Word, text, or images up to 50 MB
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-medium text-[11px]">
          Upload file
        </span>
      </button>
    </div>
  );
}
