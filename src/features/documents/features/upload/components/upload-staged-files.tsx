"use client";

import React from "react";
import { FileText, File, Image as ImageIcon, Trash2 } from "lucide-react";
import { formatBytes, getFileCategory } from "../../../utils/file-helpers";

interface UploadStagedFilesProps {
  files: File[];
  onRemoveFile: (index: number) => void;
  isLoading: boolean;
}

export function UploadStagedFiles({ files, onRemoveFile, isLoading }: UploadStagedFilesProps) {
  if (files.length === 0) return null;

  const getFileIcon = (file: File) => {
    const category = getFileCategory(file.type, file.name);
    if (category === "pdf") return <FileText className="h-4 w-4 text-rose-500" />;
    if (category === "word") return <FileText className="h-4 w-4 text-blue-500" />;
    if (category === "image") return <ImageIcon className="h-4 w-4 text-emerald-500" />;
    return <File className="h-4 w-4 text-amber-500" />;
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
        <span className="font-medium">Selected files ({files.length})</span>
        <span>{formatBytes(files.reduce((acc, f) => acc + f.size, 0))} total</span>
      </div>
      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {files.map((file, idx) => (
          <div
            key={`${file.name}-${idx}`}
            className="flex items-center justify-between p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/70 text-xs"
          >
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              <div className="h-8 w-8 shrink-0 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                {getFileIcon(file)}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-stone-900 dark:text-stone-100 truncate">
                  {file.name}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  {formatBytes(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemoveFile(idx)}
              disabled={isLoading}
              aria-label={`Remove ${file.name}`}
              className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
