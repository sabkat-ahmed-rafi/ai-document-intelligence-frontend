"use client";

import React from "react";
import { FileText, Info, Sparkles, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";
import { DocumentStatusBadge } from "../../../components/document-status-badge";
import { formatBytes } from "../../../utils/file-helpers";
import { useDocumentDetail } from "../hooks/use-document-detail";
import { DocumentProgressBanner } from "./document-progress-banner";
import { DocumentSummaryTab } from "./document-summary-tab";
import { DocumentInfoTab } from "./document-info-tab";
import { DocumentDetailFooter } from "./document-detail-footer";

interface DocumentDetailModalProps {
  documentId: string;
  onClose: () => void;
}

export function DocumentDetailModal({ documentId, onClose }: DocumentDetailModalProps) {
  const detail = useDocumentDetail(documentId, onClose);

  if (!detail.doc && detail.isDocLoading) {
    return (
      <Modal isOpen onClose={onClose} title="Loading document..." size="sm">
        <div className="flex items-center justify-center gap-3 py-6">
          <Loader2 className="h-5 w-5 animate-spin text-amber-600" />
          <span className="text-xs text-stone-600 dark:text-stone-300">
            Fetching document details...
          </span>
        </div>
      </Modal>
    );
  }

  if (!detail.doc) return null;

  const { doc } = detail;
  const formattedDate = new Date(doc.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={doc.title || doc.original_filename}
      subtitle={`${doc.original_filename} • ${formatBytes(doc.file_size)}`}
      size="xl"
      icon={
        <div className="h-10 w-10 rounded-xl bg-amber-100/70 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-900/50 flex items-center justify-center text-amber-700 dark:text-amber-400">
          <FileText className="h-5 w-5" />
        </div>
      }
      footer={
        <DocumentDetailFooter
          status={doc.status}
          downloadUrl={doc.download_url}
          isReprocessing={detail.isReprocessing}
          isDeleting={detail.isDeleting}
          showDeleteConfirm={detail.showDeleteConfirm}
          onReprocess={detail.handleReprocess}
          onToggleDeleteConfirm={detail.setShowDeleteConfirm}
          onConfirmDelete={detail.handleDelete}
          onClose={onClose}
        />
      }
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {(["summary", "details"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => detail.setActiveTab(tab)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5",
                  detail.activeTab === tab
                    ? "bg-stone-900 text-stone-100 dark:bg-stone-100 dark:text-stone-900 shadow-2xs"
                    : "text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800"
                )}
              >
                {tab === "summary" ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Summary</span>
                  </>
                ) : (
                  <>
                    <Info className="h-3.5 w-3.5" />
                    <span>File details</span>
                  </>
                )}
              </button>
            ))}
          </div>

          <DocumentStatusBadge status={doc.status} errorMessage={doc.error_message} />
        </div>

        {detail.isDocActive && (
          <DocumentProgressBanner
            liveProgress={detail.liveProgress}
            fallbackStatus={doc.status}
            displayPercent={detail.displayPercent}
          />
        )}

        {detail.activeTab === "summary" ? (
          <DocumentSummaryTab
            doc={doc}
            summaryData={detail.summaryData}
            isGeneratingSummary={detail.isGeneratingSummary}
            isReprocessing={detail.isReprocessing}
            onGenerateSummary={detail.handleGenerateSummary}
            onReprocess={detail.handleReprocess}
          />
        ) : (
          <DocumentInfoTab doc={doc} formattedDate={formattedDate} />
        )}
      </div>
    </Modal>
  );
}
