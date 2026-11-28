"use client";

import React, { createContext, useContext } from "react";
import { Collection } from "@/features/collections/types";

export interface WorkspaceContextValue {
  activeCollectionId?: string;
  activeDocumentId?: string;
  activeScopeLabel: string;
  collectionsCount: number;
  totalDocuments: number;
  totalThreads: number;
  userInitial: string;
  setActiveCollectionId: (id?: string) => void;
  setActiveDocumentId: (id?: string) => void;
  selectCollectionCard: (col: Collection) => void;
  openUploadModal: () => void;
  openCreateCollectionModal: () => void;
  navigateToThread: (threadId: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({
  value,
  children,
}: {
  value: WorkspaceContextValue;
  children: React.ReactNode;
}) {
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspaceContext(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspaceContext must be used inside WorkspaceShell");
  }
  return ctx;
}
