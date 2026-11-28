"use client";

import React from "react";
import { AccountSettingsModal } from "@/features/auth/components/account-settings-modal";
import { CreateCollectionModal } from "@/features/collections/components/create-collection-modal";
import { DocumentUploadModal } from "@/features/documents/features/upload/components/document-upload-modal";
import { ChatSidebar } from "@/features/chat/features/sidebar/components/chat-sidebar";
import { useWorkspace } from "../hooks/use-workspace";
import { WorkspaceProvider } from "../context/workspace-context";
import { WorkspaceHeader } from "./workspace-header";

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const ws = useWorkspace();
  const isReady = ws.isMounted && !ws.isLoading && Boolean(ws.user);

  const displayName = ws.user?.first_name || ws.user?.email.split("@")[0] || "User";
  const userInitial = displayName.charAt(0).toUpperCase();

  return (
    <WorkspaceProvider
      value={{
        activeCollectionId: ws.activeCollectionId,
        activeDocumentId: ws.activeDocumentId,
        activeScopeLabel: ws.activeScopeLabel,
        collectionsCount: ws.collectionsCount,
        totalDocuments: ws.totalDocuments,
        totalThreads: ws.totalThreads,
        userInitial,
        setActiveCollectionId: ws.setActiveCollectionId,
        setActiveDocumentId: ws.setActiveDocumentId,
        selectCollectionCard: ws.handleSelectCollectionCard,
        openUploadModal: () => ws.setIsUploadModalOpen(true),
        openCreateCollectionModal: () => ws.setIsCreateModalOpen(true),
        navigateToThread: ws.handleSelectThread,
      }}
    >
      {!isReady && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF8F5] dark:bg-[#0C0A09]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-3 border-amber-600 border-t-transparent" />
            <p className="text-xs text-stone-500 dark:text-stone-400">Loading your workspace...</p>
          </div>
        </div>
      )}

      <div
        aria-hidden={!isReady}
        className="flex h-screen w-screen overflow-hidden bg-[#FAF8F5] dark:bg-[#0C0A09] text-stone-900 dark:text-stone-100"
      >
        <ChatSidebar
          currentView={ws.currentView}
          activeThreadId={ws.activeThreadId}
          onSelectThread={ws.handleSelectThread}
          onNewChat={ws.handleNewChat}
          activeCollectionId={ws.activeCollectionId}
          onSelectCollection={ws.setActiveCollectionId}
          isCollapsed={ws.isSidebarCollapsed}
          onToggleCollapse={() => ws.setIsSidebarCollapsed((prev) => !prev)}
          onSwitchView={ws.handleSwitchView}
          onOpenSettings={() => ws.setIsSettingsModalOpen(true)}
          userEmail={ws.user?.email}
          userDisplayName={displayName}
          onLogout={ws.handleLogout}
        />

        <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
          <WorkspaceHeader
            currentView={ws.currentView}
            activeThreadId={ws.activeThreadId}
            isSidebarCollapsed={ws.isSidebarCollapsed}
            onExpandSidebar={() => ws.setIsSidebarCollapsed(false)}
            onReturnToChat={ws.handleNewChat}
            onOpenUpload={() => ws.setIsUploadModalOpen(true)}
          />
          {children}
        </div>

        <CreateCollectionModal
          isOpen={ws.isCreateModalOpen}
          onClose={() => ws.setIsCreateModalOpen(false)}
        />

        <DocumentUploadModal
          isOpen={ws.isUploadModalOpen}
          onClose={() => ws.setIsUploadModalOpen(false)}
          defaultCollectionId={ws.activeCollectionId}
        />

        <AccountSettingsModal
          isOpen={ws.isSettingsModalOpen}
          onClose={() => ws.setIsSettingsModalOpen(false)}
        />
      </div>
    </WorkspaceProvider>
  );
}
