"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { CitationSource } from "../../../types";
import { useChatStream } from "../hooks/use-chat-stream";
import { ChatMessageBubble } from "./chat-message-bubble";
import { ChatPromptInput } from "./chat-prompt-input";
import { ChatWelcomeCanvas } from "./chat-welcome-canvas";
import { CitationInspectorDrawer } from "../../citations/components/citation-inspector-drawer";
import { DocumentUploadModal } from "@/features/documents/features/upload/components/document-upload-modal";
import { DocumentDetailModal } from "@/features/documents/features/detail/components/document-detail-modal";

interface ChatViewProps {
  activeThreadId?: string;
  onSelectThread: (threadId: string) => void;
  activeCollectionId?: string;
  activeDocumentId?: string;
  activeScopeLabel: string;
  onSelectCollection: (collectionId?: string) => void;
  onSelectDocument: (documentId?: string) => void;
  userInitial?: string;
}

export function ChatView({
  activeThreadId,
  onSelectThread,
  activeCollectionId,
  activeDocumentId,
  activeScopeLabel,
  onSelectCollection,
  onSelectDocument,
  userInitial = "U",
}: ChatViewProps) {
  const [selectedCitation, setSelectedCitation] = useState<CitationSource | null>(null);
  const [inspectingDocId, setInspectingDocId] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [droppedFiles, setDroppedFiles] = useState<File[]>([]);

  const {
    persistedMessages,
    pendingUserMessage,
    streamingContent,
    streamingCitations,
    isStreaming,
    isThreadLoading,
    messagesEndRef,
    handleSendMessage,
    handleStopGenerating,
  } = useChatStream({
    activeThreadId,
    activeCollectionId,
    activeDocumentId,
    onSelectThread,
  });

  const handleFileDrop = (files: File[]) => {
    setDroppedFiles(files);
    setIsUploadOpen(true);
  };

  const handleCloseUpload = () => {
    setIsUploadOpen(false);
    setDroppedFiles([]);
  };

  const hasConversation =
    Boolean(activeThreadId) || Boolean(pendingUserMessage) || streamingContent !== null;
  const isEmptyThread =
    persistedMessages.length === 0 && !pendingUserMessage && streamingContent === null;

  return (
    <div className="flex-1 flex h-full relative overflow-hidden bg-[#FAF8F5] dark:bg-[#0C0A09]">
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <div className="flex-1 overflow-y-auto px-2 py-4">
          {!hasConversation || (isEmptyThread && !isThreadLoading) ? (
            <ChatWelcomeCanvas
              onSelectPrompt={handleSendMessage}
              activeCollectionName={activeScopeLabel}
              onOpenUpload={() => setIsUploadOpen(true)}
              onFileDrop={handleFileDrop}
            />
          ) : isThreadLoading && persistedMessages.length === 0 && !pendingUserMessage ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-2 text-stone-500 text-xs">
                <Loader2 className="h-6 w-6 animate-spin text-amber-600" />
                <span>Loading conversation...</span>
              </div>
            </div>
          ) : (
            <div className="space-y-4 max-w-4xl mx-auto pb-4">
              {persistedMessages.map((msg) => (
                <ChatMessageBubble
                  key={msg.id}
                  message={msg}
                  onSelectCitation={setSelectedCitation}
                  userInitial={userInitial}
                />
              ))}

              {pendingUserMessage && (
                <ChatMessageBubble message={pendingUserMessage} userInitial={userInitial} />
              )}

              {isStreaming && streamingContent !== null && (
                <ChatMessageBubble
                  message={{
                    id: "streaming-temp",
                    thread_id: activeThreadId || "",
                    role: "assistant",
                    content: (streamingContent || "Thinking") + " ▍",
                    citations: streamingCitations,
                    created_at: new Date().toISOString(),
                  }}
                  onSelectCitation={setSelectedCitation}
                />
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <ChatPromptInput
          onSendMessage={handleSendMessage}
          isLoading={isStreaming}
          onStopGenerating={handleStopGenerating}
          activeScopeLabel={activeScopeLabel}
          activeCollectionId={activeCollectionId}
          activeDocumentId={activeDocumentId}
          onSelectCollection={onSelectCollection}
          onSelectDocument={onSelectDocument}
          onOpenUpload={() => setIsUploadOpen(true)}
        />
      </div>

      {selectedCitation && (
        <CitationInspectorDrawer
          citation={selectedCitation}
          onClose={() => setSelectedCitation(null)}
          onOpenDocument={(docId) => setInspectingDocId(docId)}
        />
      )}

      <DocumentUploadModal
        isOpen={isUploadOpen}
        onClose={handleCloseUpload}
        defaultCollectionId={activeCollectionId}
        initialFiles={droppedFiles}
      />

      {inspectingDocId && (
        <DocumentDetailModal
          documentId={inspectingDocId}
          onClose={() => setInspectingDocId(null)}
        />
      )}
    </div>
  );
}
