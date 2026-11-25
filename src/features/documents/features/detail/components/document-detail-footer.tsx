"use client";

import React from "react";
import { Download, RotateCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DocumentDetailFooterProps {
  status: string;
  downloadUrl?: string | null;
  isReprocessing: boolean;
  isDeleting: boolean;
  showDeleteConfirm: boolean;
  onReprocess: () => void;
  onToggleDeleteConfirm: (show: boolean) => void;
  onConfirmDelete: () => void;
  onClose: () => void;
}

export function DocumentDetailFooter({
  status,
  downloadUrl,
  isReprocessing,
  isDeleting,
  showDeleteConfirm,
  onReprocess,
  onToggleDeleteConfirm,
  onConfirmDelete,
  onClose,
}: DocumentDetailFooterProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onReprocess}
          disabled={isReprocessing || status === "processing"}
          className="gap-1.5 text-xs"
        >
          <RotateCw className={cn("h-3.5 w-3.5", isReprocessing && "animate-spin")} />
          <span>Re-process</span>
        </Button>

        {showDeleteConfirm ? (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-rose-600 dark:text-rose-400 font-medium">Delete?</span>
            <Button
              variant="danger"
              size="sm"
              onClick={onConfirmDelete}
              disabled={isDeleting}
              className="h-7 px-2.5 text-xs"
            >
              {isDeleting ? "Deleting..." : "Confirm"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onToggleDeleteConfirm(false)}
              className="h-7 px-2 text-xs"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggleDeleteConfirm(true)}
            className="gap-1.5 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:border-rose-200 dark:hover:border-rose-800"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete</span>
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2">
        {downloadUrl && (
          <a
            href={downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-xs font-medium text-stone-800 dark:text-stone-200 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        )}
        <Button size="sm" onClick={onClose} className="text-xs">
          Done
        </Button>
      </div>
    </div>
  );
}
