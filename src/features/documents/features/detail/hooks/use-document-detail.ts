"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { DocumentProgressEvent } from "../../../types";
import { streamDocumentProgress } from "../../../utils/sse-progress";
import {
  useGetDocumentQuery,
  useGetDocumentSummaryQuery,
  useGenerateDocumentSummaryMutation,
  useProcessDocumentMutation,
  useDeleteDocumentMutation,
} from "../../../api/documents-api";

const STAGE_CEILINGS: Record<string, number> = {
  starting: 14,
  downloading: 28,
  parsing: 52,
  chunking: 72,
  embedding: 88,
  summarizing: 98,
  completed: 100,
};

export function useDocumentDetail(documentId: string, onClose: () => void) {
  const [activeTab, setActiveTab] = useState<"summary" | "details">("summary");
  const [liveProgress, setLiveProgress] = useState<DocumentProgressEvent | null>(null);
  const [crawledPercent, setCrawledPercent] = useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const {
    data: docRes,
    isLoading: isDocLoading,
    refetch: refetchDoc,
  } = useGetDocumentQuery(documentId);

  const doc = docRes?.data;
  const isDocActive = doc?.status === "pending" || doc?.status === "processing";

  const { data: summaryRes, refetch: refetchSummary } = useGetDocumentSummaryQuery(documentId, {
    skip: !doc || doc.status !== "completed",
  });

  const displayPercent =
    doc?.status === "completed"
      ? 100
      : Math.min(100, Math.max(crawledPercent, liveProgress?.progress ?? (isDocActive ? 12 : 0)));

  useEffect(() => {
    if (!isDocActive) return;

    const currentStage =
      liveProgress?.stage || (doc?.status === "processing" ? "parsing" : "starting");
    const ceiling = STAGE_CEILINGS[currentStage] ?? 95;

    const intervalId = setInterval(() => {
      setCrawledPercent((prev) => {
        if (prev >= ceiling) return prev;
        const step = Math.max(0.15, (ceiling - prev) * 0.07);
        return Math.min(ceiling, Math.round((prev + step) * 10) / 10);
      });
    }, 200);

    return () => clearInterval(intervalId);
  }, [isDocActive, liveProgress?.stage, doc?.status]);

  useEffect(() => {
    if (!isDocActive) return;

    const abortController = new AbortController();

    streamDocumentProgress(
      documentId,
      (event) => {
        setLiveProgress(event);
        if (event.is_terminal || event.status === "completed" || event.status === "failed") {
          setCrawledPercent(100);
          refetchDoc();
          refetchSummary();
        }
      },
      {
        signal: abortController.signal,
        onComplete: () => {
          setCrawledPercent(100);
          refetchDoc();
          refetchSummary();
        },
      }
    );

    return () => {
      abortController.abort();
      setLiveProgress(null);
    };
  }, [documentId, isDocActive, refetchDoc, refetchSummary]);

  const [generateSummary, { isLoading: isGeneratingSummary }] =
    useGenerateDocumentSummaryMutation();
  const [reprocessDocument, { isLoading: isReprocessing }] = useProcessDocumentMutation();
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();

  const handleDelete = async () => {
    try {
      await deleteDocument(documentId).unwrap();
      toast.success("Document deleted");
      onClose();
    } catch {
      toast.error("Could not delete document. Please try again.");
    }
  };

  const handleGenerateSummary = async () => {
    try {
      await generateSummary(documentId).unwrap();
      toast.success("Summary generated");
      refetchSummary();
    } catch {
      toast.error("Could not generate summary. Please try again.");
    }
  };

  const handleReprocess = async () => {
    try {
      await reprocessDocument({ documentId }).unwrap();
      toast.success("Document queued for re-processing");
      refetchDoc();
    } catch {
      toast.error("Could not restart processing. Please try again.");
    }
  };

  const summaryData =
    summaryRes?.data ||
    (doc?.doc_metadata?.summary
      ? {
          title: doc.title,
          summary: doc.doc_metadata.summary,
          entities: doc.doc_metadata.entities,
        }
      : null);

  return {
    doc,
    isDocLoading,
    isDocActive,
    activeTab,
    setActiveTab,
    liveProgress,
    displayPercent,
    summaryData,
    isGeneratingSummary,
    isReprocessing,
    isDeleting,
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleDelete,
    handleGenerateSummary,
    handleReprocess,
  };
}
