"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  FileText,
  File,
  Image as ImageIcon,
  Folder,
  AlertCircle,
  RotateCw,
  UploadCloud,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { DocumentStatusBadge } from "./document-status-badge";
import { DocumentUploadModal } from "./document-upload-modal";
import { DocumentDetailModal } from "./document-detail-modal";
import { DocumentSearchToolbar } from "./search/document-search-toolbar";
import { SemanticSearchResults } from "./search/semantic-search-results";
import {
  useListDocumentsQuery,
  useProcessDocumentMutation,
  useSearchDocumentsMutation,
  useDeleteDocumentMutation,
} from "../api/documents-api";
import { useListCollectionsQuery } from "@/features/collections/api/collections-api";
import { formatBytes, getFileCategory } from "../utils/file-helpers";
import { streamUserDocumentsProgress } from "../utils/sse-progress";
import { Button } from "@/components/ui/button";
import { ChunkSearchResult, SearchMode } from "../types";

interface DocumentListProps {
  initialCollectionId?: string;
  onOpenUpload?: () => void;
}

export function DocumentList({ initialCollectionId, onOpenUpload }: DocumentListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(
    initialCollectionId || ""
  );
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [retryingDocId, setRetryingDocId] = useState<string | null>(null);

  // Semantic AI Search State
  const [isAiSearch, setIsAiSearch] = useState(false);
  const [semanticQuery, setSemanticQuery] = useState("");
  const [searchMode, setSearchMode] = useState<SearchMode>("hybrid");
  const [searchResults, setSearchResults] = useState<ChunkSearchResult[] | null>(null);

  const [searchDocuments, { isLoading: isSearching }] = useSearchDocumentsMutation();

  const handleExecuteSemanticSearch = async () => {
    if (!semanticQuery.trim()) return;
    try {
      const res = await searchDocuments({
        query: semanticQuery.trim(),
        mode: searchMode,
        collection_id: selectedCollectionId || null,
        limit: 10,
      }).unwrap();
      setSearchResults(res.data);
    } catch {
      toast.error("Semantic search failed. Check backend connection or try keyword mode.");
    }
  };

  const handleClearSemanticSearch = () => {
    setSearchResults(null);
    setSemanticQuery("");
  };

  // Collections list for filtering
  const { data: collectionsRes } = useListCollectionsQuery();
  const collections = useMemo(
    () => collectionsRes?.data?.collections ?? [],
    [collectionsRes?.data?.collections]
  );

  // Query documents without unconditional polling
  const {
    data: documentsRes,
    isLoading,
    refetch,
  } = useListDocumentsQuery(
    selectedCollectionId ? { collection_id: selectedCollectionId } : undefined
  );

  const [processDocument] = useProcessDocumentMutation();
  const [deleteDocument] = useDeleteDocumentMutation();

  const handleDeleteDocument = async (e: React.MouseEvent, docId: string, title: string) => {
    e.stopPropagation();
    if (
      !window.confirm(
        `Are you sure you want to delete "${title}"? This will purge all parsed chunks, vector embeddings, and storage files.`
      )
    ) {
      return;
    }

    try {
      await deleteDocument(docId).unwrap();
      toast.success("Document deleted successfully");
    } catch {
      toast.error("Failed to delete document. Please try again.");
    }
  };

  const rawDocuments = useMemo(
    () => documentsRes?.data?.documents ?? [],
    [documentsRes?.data?.documents]
  );

  const hasActiveProcessing = useMemo(() => {
    return rawDocuments.some((doc) => doc.status === "pending" || doc.status === "processing");
  }, [rawDocuments]);

  // Real-time SSE streaming for document status & pipeline events (replaces polling)
  useEffect(() => {
    if (!hasActiveProcessing) return;

    const abortController = new AbortController();

    streamUserDocumentsProgress(
      (event) => {
        if (event.is_terminal || event.status === "completed" || event.status === "failed") {
          refetch();
        }
      },
      {
        signal: abortController.signal,
      }
    );

    return () => {
      abortController.abort();
    };
  }, [hasActiveProcessing, refetch]);

  // Client-side search filtering
  const filteredDocuments = useMemo(() => {
    if (!searchQuery.trim()) return rawDocuments;
    const q = searchQuery.toLowerCase().trim();
    return rawDocuments.filter((doc) => {
      const summaryText =
        typeof doc.doc_metadata?.summary === "string"
          ? doc.doc_metadata.summary
          : (doc.doc_metadata?.summary as { executive_summary?: string } | undefined)?.executive_summary;

      return (
        doc.title?.toLowerCase().includes(q) ||
        doc.original_filename?.toLowerCase().includes(q) ||
        summaryText?.toLowerCase().includes(q)
      );
    });
  }, [rawDocuments, searchQuery]);

  const getFileIcon = (mimeType?: string, filename?: string) => {
    const category = getFileCategory(mimeType, filename);
    switch (category) {
      case "pdf":
        return <FileText className="h-5 w-5 text-rose-500" />;
      case "word":
        return <FileText className="h-5 w-5 text-blue-500" />;
      case "image":
        return <ImageIcon className="h-5 w-5 text-emerald-500" />;
      default:
        return <File className="h-5 w-5 text-amber-500" />;
    }
  };

  const collectionMap = useMemo(() => {
    const map = new Map<string, string>();
    collections.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [collections]);

  const documentsMap = useMemo(() => {
    const map = new Map<string, (typeof rawDocuments)[0]>();
    rawDocuments.forEach((d) => map.set(d.id, d));
    return map;
  }, [rawDocuments]);

  const handleOpenUpload = () => {
    if (onOpenUpload) {
      onOpenUpload();
    } else {
      setIsUploadOpen(true);
    }
  };

  const handleRetryProcessing = async (e: React.MouseEvent, docId: string) => {
    e.stopPropagation();
    setRetryingDocId(docId);
    try {
      await processDocument({ documentId: docId }).unwrap();
      toast.success("Document re-queued for AI processing");
      refetch();
    } catch {
      toast.error("Failed to re-trigger processing");
    } finally {
      setRetryingDocId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <DocumentSearchToolbar
        isAiSearch={isAiSearch}
        onToggleAiSearch={(active) => {
          setIsAiSearch(active);
          if (!active) {
            setSearchResults(null);
          }
        }}
        filterQuery={searchQuery}
        onFilterQueryChange={setSearchQuery}
        semanticQuery={semanticQuery}
        onSemanticQueryChange={setSemanticQuery}
        searchMode={searchMode}
        onSearchModeChange={setSearchMode}
        onExecuteSemanticSearch={handleExecuteSemanticSearch}
        isSearching={isSearching}
        collections={collections}
        selectedCollectionId={selectedCollectionId}
        onSelectCollection={setSelectedCollectionId}
        totalDocsCount={rawDocuments.length}
        onOpenUpload={handleOpenUpload}
      />

      {/* Render View: AI Semantic Search Results vs Standard Document Grid */}
      {isAiSearch && (searchResults !== null || isSearching) ? (
        <SemanticSearchResults
          results={searchResults || []}
          isLoading={isSearching}
          searchQuery={semanticQuery}
          searchMode={searchMode}
          documentsMap={documentsMap}
          onSelectDocument={(docId) => setSelectedDocId(docId)}
          onClearSearch={handleClearSemanticSearch}
        />
      ) : isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-[#141210]/60 p-4 animate-pulse flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-stone-200 dark:bg-stone-800" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3.5 w-2/3 bg-stone-200 dark:bg-stone-800 rounded-md" />
                  <div className="h-2.5 w-1/3 bg-stone-100 dark:bg-stone-800/60 rounded-md" />
                </div>
              </div>
              <div className="h-4 w-1/4 bg-stone-100 dark:bg-stone-800 rounded-md" />
            </div>
          ))}
        </div>
      ) : filteredDocuments.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-stone-300 dark:border-stone-800 bg-white/40 dark:bg-[#141210]/40 space-y-3">
          <div className="h-12 w-12 rounded-2xl bg-amber-100/70 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
              {searchQuery ? "No matching documents found" : "No documents indexed yet"}
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm">
              {searchQuery
                ? `No documents matched "${searchQuery}". Clear your search query to see all indexed documents.`
                : "Upload PDF research reports, contracts, or text files to start conversational semantic search with precise page citations."}
            </p>
          </div>
          {!searchQuery && (
            <Button
              size="sm"
              onClick={handleOpenUpload}
              className="gap-1.5 text-xs shadow-xs"
            >
              <UploadCloud className="h-4 w-4" />
              <span>Upload Document</span>
            </Button>
          )}
        </div>
      ) : (
        /* Document Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredDocuments.map((doc) => {
            const collectionName = doc.collection_id
              ? collectionMap.get(doc.collection_id)
              : null;
            const isRetrying = retryingDocId === doc.id;

            return (
              <div
                key={doc.id}
                onClick={() => setSelectedDocId(doc.id)}
                className="group relative flex flex-col justify-between rounded-2xl border border-stone-300/80 dark:border-stone-800 bg-white dark:bg-[#141210] p-4 shadow-xs transition-all duration-150 ease-out hover:border-stone-400 dark:hover:border-stone-700 hover:shadow-md cursor-pointer active:scale-[0.99]"
              >
                <div>
                  {/* Top Header: File Icon + Status Badge + Actions */}
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="h-9 w-9 shrink-0 rounded-xl bg-stone-100 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-150">
                      {getFileIcon(doc.mime_type, doc.original_filename)}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DocumentStatusBadge
                        status={doc.status}
                        errorMessage={doc.error_message}
                      />
                      <button
                        type="button"
                        title="Delete Document"
                        onClick={(e) =>
                          handleDeleteDocument(e, doc.id, doc.title || doc.original_filename)
                        }
                        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Title & Filename */}
                  <div className="mt-3 space-y-1">
                    <h3 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {doc.title || doc.original_filename}
                    </h3>
                    <p className="text-[11px] font-mono text-stone-500 dark:text-stone-400 truncate">
                      {doc.original_filename}
                    </p>
                  </div>

                  {/* If Failed: Clear, user-friendly error callout & retry button */}
                  {doc.status === "failed" && (
                    <div className="mt-3 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/50 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-[10px] font-mono font-semibold uppercase text-rose-600 dark:text-rose-400">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          <span>Processing Issue</span>
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleRetryProcessing(e, doc.id)}
                          disabled={isRetrying}
                          className="flex items-center gap-1 text-[10px] font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
                        >
                          <RotateCw className={`h-2.5 w-2.5 ${isRetrying ? "animate-spin" : ""}`} />
                          <span>Retry</span>
                        </button>
                      </div>
                      <p className="text-[11px] text-rose-700 dark:text-rose-300/90 line-clamp-2 leading-tight">
                        {doc.error_message || "Ingestion pipeline was interrupted."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Metadata: Size, Pages/Chunks, Collection Pill */}
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 font-mono">
                  <div className="flex items-center gap-2">
                    <span>{formatBytes(doc.file_size)}</span>
                    {doc.doc_metadata?.chunk_count && (
                      <span className="flex items-center gap-0.5 text-stone-400 dark:text-stone-500">
                        • {doc.doc_metadata.chunk_count} chunks
                      </span>
                    )}
                  </div>

                  {collectionName ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 text-[10px] truncate max-w-[110px]">
                      <Folder className="h-2.5 w-2.5" />
                      {collectionName}
                    </span>
                  ) : (
                    <span className="text-[10px] text-stone-400">Standalone</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Modal */}
      <DocumentUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        defaultCollectionId={selectedCollectionId}
      />

      {/* Document Detail Inspector Modal */}
      {selectedDocId && (
        <DocumentDetailModal
          documentId={selectedDocId}
          onClose={() => setSelectedDocId(null)}
        />
      )}
    </div>
  );
}
