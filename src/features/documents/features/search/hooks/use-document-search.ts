"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useSearchDocumentsMutation } from "../../../api/documents-api";
import { ChunkSearchResult, SearchMode } from "../../../types";

export function useDocumentSearch(selectedCollectionId: string) {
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
      toast.error("Search failed. Please try again.");
    }
  };

  const handleClearSemanticSearch = () => {
    setSearchResults(null);
    setSemanticQuery("");
  };

  return {
    isAiSearch,
    setIsAiSearch,
    semanticQuery,
    setSemanticQuery,
    searchMode,
    setSearchMode,
    searchResults,
    setSearchResults,
    isSearching,
    handleExecuteSemanticSearch,
    handleClearSemanticSearch,
  };
}
