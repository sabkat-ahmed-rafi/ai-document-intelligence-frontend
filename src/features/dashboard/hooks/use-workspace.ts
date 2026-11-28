"use client";

import { useEffect, useState, useMemo, useSyncExternalStore } from "react";
import { useRouter, usePathname, useParams } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useListCollectionsQuery } from "@/features/collections/api/collections-api";
import { Collection } from "@/features/collections/types";
import { useListDocumentsQuery } from "@/features/documents/api/documents-api";
import { useListThreadsQuery } from "@/features/chat/api/chat-api";

const emptySubscribe = () => () => {};

export function useWorkspace() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ threadId?: string }>();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const currentView: "chat" | "library" = pathname.startsWith("/dashboard/library")
    ? "library"
    : "chat";
  const activeThreadId = typeof params?.threadId === "string" ? params.threadId : undefined;

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeCollectionId, setActiveCollectionIdState] = useState<string | undefined>(undefined);
  const [activeDocumentId, setActiveDocumentIdState] = useState<string | undefined>(undefined);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const skipQueries = !isMounted || !isAuthenticated;
  const { data: collectionsData } = useListCollectionsQuery(undefined, { skip: skipQueries });
  const { data: documentsData } = useListDocumentsQuery(undefined, { skip: skipQueries });
  const { data: threadsData } = useListThreadsQuery(undefined, { skip: skipQueries });

  const collections = useMemo(
    () => collectionsData?.data?.collections ?? [],
    [collectionsData?.data?.collections]
  );
  const documents = useMemo(
    () => documentsData?.data?.documents ?? [],
    [documentsData?.data?.documents]
  );

  const collectionsCount = collectionsData?.data?.total ?? collections.length;
  const totalDocuments = documentsData?.data?.total ?? documents.length;
  const totalThreads = threadsData?.data?.total ?? threadsData?.data?.items?.length ?? 0;

  const setActiveCollectionId = (id?: string) => {
    setActiveCollectionIdState(id);
    if (id !== undefined) setActiveDocumentIdState(undefined);
  };

  const setActiveDocumentId = (id?: string) => {
    setActiveDocumentIdState(id);
    if (id !== undefined) setActiveCollectionIdState(undefined);
  };

  const activeScopeLabel = useMemo(() => {
    if (activeDocumentId) {
      const doc = documents.find((d) => d.id === activeDocumentId);
      return doc?.title || doc?.original_filename || "Selected document";
    }
    if (activeCollectionId) {
      return collections.find((c) => c.id === activeCollectionId)?.name ?? "All documents";
    }
    return "All documents";
  }, [activeDocumentId, activeCollectionId, documents, collections]);

  const handleNewChat = () => router.push("/dashboard");
  const handleSelectThread = (threadId: string) => router.push(`/dashboard/chat/${threadId}`);
  const handleSwitchView = (view: "chat" | "library") =>
    router.push(view === "library" ? "/dashboard/library" : "/dashboard");

  const handleSelectCollectionCard = (col: Collection) => {
    setActiveCollectionId(col.id);
    toast.info(`Showing documents in "${col.name}"`);
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out");
    } finally {
      router.push("/login");
    }
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        router.push("/dashboard");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return {
    user,
    isMounted,
    isLoading,
    currentView,
    activeThreadId,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    activeCollectionId,
    setActiveCollectionId,
    activeDocumentId,
    setActiveDocumentId,
    activeScopeLabel,
    collectionsCount,
    totalDocuments,
    totalThreads,
    isCreateModalOpen,
    setIsCreateModalOpen,
    isUploadModalOpen,
    setIsUploadModalOpen,
    isSettingsModalOpen,
    setIsSettingsModalOpen,
    handleNewChat,
    handleSelectThread,
    handleSwitchView,
    handleSelectCollectionCard,
    handleLogout,
  };
}
