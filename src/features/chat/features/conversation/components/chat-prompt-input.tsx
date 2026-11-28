"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";
import { ArrowUp, Paperclip, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatScopePicker } from "./chat-scope-picker";

interface ChatPromptInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onStopGenerating?: () => void;
  activeScopeLabel: string;
  activeCollectionId?: string;
  activeDocumentId?: string;
  onSelectCollection: (collectionId?: string) => void;
  onSelectDocument: (documentId?: string) => void;
  onOpenUpload: () => void;
  placeholder?: string;
}

export function ChatPromptInput({
  onSendMessage,
  isLoading,
  onStopGenerating,
  activeScopeLabel,
  activeCollectionId,
  activeDocumentId,
  onSelectCollection,
  onSelectDocument,
  onOpenUpload,
  placeholder = "Ask a question about your documents...",
}: ChatPromptInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [input]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const hasText = input.trim().length > 0;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-4 sm:pb-6">
      <div className="relative rounded-2xl border border-stone-300/90 dark:border-stone-800 bg-white/95 dark:bg-[#141210]/95 backdrop-blur-md shadow-lg transition-[border-color,box-shadow] focus-within:border-stone-400 dark:focus-within:border-stone-700 focus-within:shadow-xl p-2.5 space-y-2">
        <div className="flex items-center justify-between px-1">
          <ChatScopePicker
            activeScopeLabel={activeScopeLabel}
            activeCollectionId={activeCollectionId}
            activeDocumentId={activeDocumentId}
            onSelectCollection={onSelectCollection}
            onSelectDocument={onSelectDocument}
            onOpenUpload={onOpenUpload}
          />
        </div>

        <div className="flex items-end gap-2 px-1">
          <button
            type="button"
            onClick={onOpenUpload}
            aria-label="Upload document"
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
            title="Upload document"
          >
            <Paperclip className="h-4 w-4" />
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-transparent border-0 resize-none text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-0 leading-relaxed py-1.5 min-h-[36px] max-h-[160px]"
          />

          {isLoading ? (
            <button
              type="button"
              onClick={onStopGenerating}
              aria-label="Stop generating"
              className="h-8 w-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 hover:bg-rose-500 transition-[background-color,transform] active:scale-95 shadow-xs cursor-pointer"
              title="Stop generating"
            >
              <Square className="h-3.5 w-3.5 fill-white" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!hasText}
              aria-label="Send question"
              className={cn(
                "h-8 w-8 rounded-xl flex items-center justify-center shrink-0 transition-[background-color,transform] active:scale-95 shadow-xs cursor-pointer",
                hasText
                  ? "bg-amber-600 text-white hover:bg-amber-500 shadow-amber-600/20"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed"
              )}
              title="Send question (Enter)"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] text-stone-400 dark:text-stone-500 mt-2">
        Answers are grounded in your uploaded documents, with clickable page references.
      </p>
    </div>
  );
}
