"use client";

import React from "react";
import {
  FileText,
  File,
  Image as ImageIcon,
  Folder,
  AlertCircle,
  RotateCw,
  Trash2,
} from "lucide-react";
import { DocumentDetail } from "../types";
import { DocumentStatusBadge } from "./document-status-badge";
import { formatBytes, getFileCategory } from "../utils/file-helpers";

interface DocumentCardProps {
  doc: DocumentDetail;
  collectionName: string | null;
  isRetrying: boolean;
  onOpen: (docId: string) => void;
  onRequestDelete: (doc: DocumentDetail) => void;
  onRetry: (docId: string) => void;
}

export function DocumentCard({
  doc,
  collectionName,
  isRetrying,
  onOpen,
  onRequestDelete,
  onRetry,
}: DocumentCardProps) {
  const category = getFileCategory(doc.mime_type, doc.original_filename);
  const icon =
    category === "pdf" ? (
      <FileText className="h-5 w-5 text-rose-500" />
    ) : category === "word" ? (
      <FileText className="h-5 w-5 text-blue-500" />
    ) : category === "image" ? (
      <ImageIcon className="h-5 w-5 text-emerald-500" />
    ) : (
      <File className="h-5 w-5 text-amber-500" />
    );

  return (
    <div
      onClick={() => onOpen(doc.id)}
      className="group relative flex flex-col justify-between rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] p-4 shadow-xs transition-[border-color,box-shadow,transform] duration-150 ease-out hover:border-stone-400 dark:hover:border-stone-700 hover:shadow-md cursor-pointer active:scale-[0.99]"
    >
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <div className="h-9 w-9 shrink-0 rounded-xl bg-stone-100 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 flex items-center justify-center shadow-2xs">
            {icon}
          </div>
          <div className="flex items-center gap-1.5">
            <DocumentStatusBadge status={doc.status} errorMessage={doc.error_message} />
            <button
              type="button"
              aria-label={`Delete ${doc.title || doc.original_filename}`}
              onClick={(e) => {
                e.stopPropagation();
                onRequestDelete(doc);
              }}
              className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-opacity cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <h3 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
            {doc.title || doc.original_filename}
          </h3>
          {doc.title && doc.title !== doc.original_filename && (
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {doc.original_filename}
            </p>
          )}
        </div>

        {doc.status === "failed" && (
          <div className="mt-3 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/50 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-3 w-3 shrink-0" />
                <span>Could not prepare file</span>
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRetry(doc.id);
                }}
                disabled={isRetrying}
                className="flex items-center gap-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
              >
                <RotateCw className={`h-2.5 w-2.5 ${isRetrying ? "animate-spin" : ""}`} />
                <span>Retry</span>
              </button>
            </div>
            <p className="text-[11px] text-rose-700 dark:text-rose-300/90 line-clamp-2 leading-tight">
              {doc.error_message || "Something went wrong while reading this document."}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
        <div className="flex items-center gap-2">
          <span>{formatBytes(doc.file_size)}</span>
          {doc.doc_metadata?.page_count ? (
            <span className="text-stone-400 dark:text-stone-500">
              • {doc.doc_metadata.page_count}{" "}
              {doc.doc_metadata.page_count === 1 ? "page" : "pages"}
            </span>
          ) : null}
        </div>

        {collectionName ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 text-[10px] font-medium truncate max-w-[120px]">
            <Folder className="h-2.5 w-2.5 shrink-0" />
            <span className="truncate">{collectionName}</span>
          </span>
        ) : (
          <span className="text-[10px] text-stone-400">Standalone</span>
        )}
      </div>
    </div>
  );
}
