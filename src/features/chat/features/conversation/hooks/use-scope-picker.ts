"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useListCollectionsQuery } from "@/features/collections/api/collections-api";
import { useListDocumentsQuery } from "@/features/documents/api/documents-api";

export function useScopePicker() {
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: collectionsRes } = useListCollectionsQuery(undefined, {
    skip: !isAuthenticated,
  });
  const { data: documentsRes } = useListDocumentsQuery(undefined, {
    skip: !isAuthenticated,
  });

  const collections = useMemo(
    () => collectionsRes?.data?.collections ?? [],
    [collectionsRes?.data?.collections]
  );

  const readyDocuments = useMemo(
    () =>
      (documentsRes?.data?.documents ?? []).filter((doc) => doc.status === "completed"),
    [documentsRes?.data?.documents]
  );

  const filteredCollections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return collections;
    return collections.filter((c) => c.name.toLowerCase().includes(q));
  }, [collections, query]);

  const filteredDocuments = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return readyDocuments;
    return readyDocuments.filter(
      (d) =>
        d.title?.toLowerCase().includes(q) || d.original_filename?.toLowerCase().includes(q)
    );
  }, [readyDocuments, query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    setQuery("");
  };

  return {
    isOpen,
    toggle: () => setIsOpen((prev) => !prev),
    close,
    query,
    setQuery,
    containerRef,
    totalItems: collections.length + readyDocuments.length,
    filteredCollections,
    filteredDocuments,
  };
}
