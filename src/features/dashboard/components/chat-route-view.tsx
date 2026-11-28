"use client";

import React from "react";
import { useParams } from "next/navigation";
import { ChatView } from "@/features/chat/features/conversation/components/chat-view";
import { useWorkspaceContext } from "../context/workspace-context";

export function ChatRouteView() {
  const params = useParams<{ threadId?: string }>();
  const threadId = typeof params?.threadId === "string" ? params.threadId : undefined;
  const ws = useWorkspaceContext();

  return (
    <ChatView
      activeThreadId={threadId}
      onSelectThread={ws.navigateToThread}
      activeCollectionId={ws.activeCollectionId}
      activeDocumentId={ws.activeDocumentId}
      activeScopeLabel={ws.activeScopeLabel}
      onSelectCollection={ws.setActiveCollectionId}
      onSelectDocument={ws.setActiveDocumentId}
      userInitial={ws.userInitial}
    />
  );
}
