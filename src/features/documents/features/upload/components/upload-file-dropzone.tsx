"use client";

import React, { DragEvent, ChangeEvent, RefObject } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadFileDropzoneProps {
  isDragging: boolean;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export function UploadFileDropzone({
  isDragging,
  onDragOver,
  onDragLeave,
  onDrop,
  fileInputRef,
  onFileInputChange,
}: UploadFileDropzoneProps) {
  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => fileInputRef.current?.click()}
      className={cn(
        "relative flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed transition-colors cursor-pointer text-center space-y-3",
        isDragging
          ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20"
          : "border-stone-300 dark:border-stone-800 bg-white/50 dark:bg-stone-900/30 hover:border-stone-400 dark:hover:border-stone-700 hover:bg-white/80 dark:hover:bg-stone-900/60"
      )}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileInputChange}
        multiple
        accept=".pdf,.doc,.docx,.txt,.md,.csv,.png,.jpg,.jpeg,.webp"
        className="hidden"
      />
      <div className="h-11 w-11 rounded-2xl bg-stone-100 dark:bg-stone-800/80 flex items-center justify-center text-stone-600 dark:text-stone-300">
        <UploadCloud className="h-5 w-5 text-amber-600 dark:text-amber-400" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
          Drop files here or click to browse
        </p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          PDF, Word, text, CSV, or images up to 50 MB each
        </p>
      </div>
    </div>
  );
}
