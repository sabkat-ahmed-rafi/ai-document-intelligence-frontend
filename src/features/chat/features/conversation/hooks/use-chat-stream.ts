"use client";

import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { ChatMessage, CitationSource } from "../../../types";
import { useGetThreadQuery, useCreateThreadMutation } from "../../../api/chat-api";
import { streamThreadChat } from "../../../utils/sse-stream";

interface UseChatStreamOptions {
  activeThreadId?: string;
  activeCollectionId?: string;
  activeDocumentId?: string;
  onSelectThread: (threadId: string) => void;
}

export function useChatStream({
  activeThreadId,
  activeCollectionId,
  activeDocumentId,
  onSelectThread,
}: UseChatStreamOptions) {
  const [pendingUserMessage, setPendingUserMessage] = useState<ChatMessage | null>(null);
  const [streamingContent, setStreamingContent] = useState<string | null>(null);
  const [streamingCitations, setStreamingCitations] = useState<CitationSource[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [createThread] = useCreateThreadMutation();
  const {
    data: threadRes,
    isLoading: isThreadLoading,
    refetch: refetchThread,
  } = useGetThreadQuery(activeThreadId || "", {
    skip: !activeThreadId,
  });

  const persistedMessages = threadRes?.data?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [persistedMessages.length, pendingUserMessage, streamingContent]);

  const clearStreamingState = () => {
    setIsStreaming(false);
    setStreamingContent(null);
    setStreamingCitations([]);
    setPendingUserMessage(null);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isStreaming) return;
    const trimmed = text.trim();

    let targetThreadId = activeThreadId;

    if (!targetThreadId) {
      try {
        const titlePreview = trimmed.length > 48 ? `${trimmed.slice(0, 48)}...` : trimmed;
        const res = await createThread({
          title: titlePreview,
          collection_id: activeCollectionId || null,
          document_id: activeDocumentId || null,
        }).unwrap();
        targetThreadId = res.data.id;
        onSelectThread(targetThreadId);
      } catch {
        toast.error("Could not start a new chat. Please try again.");
        return;
      }
    }

    setPendingUserMessage({
      id: `optimistic-user-${Date.now()}`,
      thread_id: targetThreadId,
      role: "user",
      content: trimmed,
      created_at: new Date().toISOString(),
    });
    setIsStreaming(true);
    setStreamingContent("");
    setStreamingCitations([]);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      for await (const event of streamThreadChat(targetThreadId, trimmed, {
        collection_id: activeCollectionId || null,
        document_id: activeDocumentId || null,
        signal: controller.signal,
      })) {
        if (event.event === "metadata" && event.data.citations) {
          setStreamingCitations(event.data.citations);
        } else if (event.event === "token") {
          setStreamingContent((prev) => (prev || "") + event.data.token);
        } else if (event.event === "done") {
          await refetchThread();
          clearStreamingState();
          break;
        } else if (event.event === "error") {
          toast.error(event.data.error || "Could not generate an answer.");
          clearStreamingState();
          break;
        }
      }
    } catch (err: unknown) {
      if ((err as Error)?.name !== "AbortError") {
        toast.error("Connection interrupted while streaming the answer.");
      }
      clearStreamingState();
    }
  };

  const handleStopGenerating = () => {
    if (!abortControllerRef.current) return;
    abortControllerRef.current.abort();
    clearStreamingState();
    toast.info("Stopped generating");
    refetchThread();
  };

  return {
    persistedMessages,
    pendingUserMessage,
    streamingContent,
    streamingCitations,
    isStreaming,
    isThreadLoading,
    messagesEndRef,
    handleSendMessage,
    handleStopGenerating,
  };
}
