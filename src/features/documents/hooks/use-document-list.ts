"use client";

import { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import {
  useListDocumentsQuery,
  useProcessDocumentMutation,
  useDeleteDocumentMutation,
} from "../api/documents-api";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useListCollectionsQuery } from "@/features/collections/api/collections-api";
import { streamUserDocumentsProgress } from "../utils/sse-progress";
import { DocumentDetail } from "../types";
import { useDocumentSearch } from "../features/search/hooks/use-document-search";

export function useDocumentList(initialCollectionId?: string) {
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollectionId, setSelectedCollectionId] = useState(initialCollectionId || "");
  const [prevInitialCollectionId, setPrevInitialCollectionId] = useState(initialCollectionId);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [deletingDoc, setDeletingDoc] = useState<DocumentDetail | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [retryingDocId, setRetryingDocId] = useState<string | null>(null);

  if (initialCollectionId !== prevInitialCollectionId) {
    setPrevInitialCollectionId(initialCollectionId);
    setSelectedCollectionId(initialCollectionId || "");
  }

  const search = useDocumentSearch(selectedCollectionId);
  const { data: collectionsRes } = useListCollectionsQuery(undefined, {
    skip: !isAuthenticated,
  });
  const collections = useMemo(
    () => collectionsRes?.data?.collections ?? [],
    [collectionsRes?.data?.collections]
  );

  const { data: documentsRes, isLoading, refetch } = useListDocumentsQuery(
    selectedCollectionId ? { collection_id: selectedCollectionId } : undefined,
    { skip: !isAuthenticated }
  );

  const [processDocument] = useProcessDocumentMutation();
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();

  const rawDocuments = useMemo(
    () => documentsRes?.data?.documents ?? [],
    [documentsRes?.data?.documents]
  );

  const hasActiveProcessing = useMemo(
    () => rawDocuments.some((doc) => doc.status === "pending" || doc.status === "processing"),
    [rawDocuments]
  );

  useEffect(() => {
    if (!hasActiveProcessing) return;
    const abortController = new AbortController();
    streamUserDocumentsProgress(
      (event) => {
        if (event.is_terminal || event.status === "completed" || event.status === "failed") {
          refetch();
        }
      },
      { signal: abortController.signal }
    );
    return () => abortController.abort();
  }, [hasActiveProcessing, refetch]);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rawDocuments;
    return rawDocuments.filter((doc) => {
      const summaryText =
        typeof doc.doc_metadata?.summary === "string"
          ? doc.doc_metadata.summary
          : (doc.doc_metadata?.summary as { executive_summary?: string } | undefined)
              ?.executive_summary;
      return (
        doc.title?.toLowerCase().includes(q) ||
        doc.original_filename?.toLowerCase().includes(q) ||
        summaryText?.toLowerCase().includes(q)
      );
    });
  }, [rawDocuments, searchQuery]);

  const collectionMap = useMemo(() => {
    const map = new Map<string, string>();
    collections.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [collections]);

  const documentsMap = useMemo(() => {
    const map = new Map<string, DocumentDetail>();
    rawDocuments.forEach((d) => map.set(d.id, d));
    return map;
  }, [rawDocuments]);

  const handleConfirmDelete = async () => {
    if (!deletingDoc) return;
    try {
      await deleteDocument(deletingDoc.id).unwrap();
      toast.success("Document deleted");
      setDeletingDoc(null);
    } catch {
      toast.error("Could not delete document. Please try again.");
    }
  };

  const handleRetryProcessing = async (docId: string) => {
    setRetryingDocId(docId);
    try {
      await processDocument({ documentId: docId }).unwrap();
      toast.success("Document queued for re-processing");
      refetch();
    } catch {
      toast.error("Could not restart processing");
    } finally {
      setRetryingDocId(null);
    }
  };

  return {
    collections,
    rawDocuments,
    filteredDocuments,
    collectionMap,
    documentsMap,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedCollectionId,
    setSelectedCollectionId,
    selectedDocId,
    setSelectedDocId,
    deletingDoc,
    setDeletingDoc,
    isDeleting,
    isUploadOpen,
    setIsUploadOpen,
    retryingDocId,
    handleConfirmDelete,
    handleRetryProcessing,
    ...search,
  };
}
