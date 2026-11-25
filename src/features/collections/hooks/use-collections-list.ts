"use client";

import { useMemo, useState } from "react";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useListCollectionsQuery } from "../api/collections-api";
import { Collection } from "../types";

export function useCollectionsList() {
  const { isAuthenticated } = useAuth();
  const { data, isLoading, isError, refetch } = useListCollectionsQuery(undefined, {
    skip: !isAuthenticated,
  });
  const collections = useMemo(() => data?.data?.collections ?? [], [data?.data?.collections]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [deletingCollection, setDeletingCollection] = useState<Collection | null>(null);

  const filteredCollections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return collections;
    return collections.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q)
    );
  }, [collections, searchQuery]);

  return {
    collections,
    filteredCollections,
    isLoading,
    isError,
    refetch,
    searchQuery,
    setSearchQuery,
    isCreateOpen,
    setIsCreateOpen,
    editingCollection,
    setEditingCollection,
    deletingCollection,
    setDeletingCollection,
  };
}
