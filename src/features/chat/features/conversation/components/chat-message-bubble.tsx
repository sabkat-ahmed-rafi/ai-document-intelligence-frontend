"use client";

import React, { useState } from "react";
import { Sparkles, Copy, Check } from "lucide-react";
import { ChatMessage, CitationSource } from "../../../types";
import { renderContentWithCitations } from "../../citations/utils/parse-citations";
import { CitationPillsBar } from "../../citations/components/citation-pills-bar";

interface ChatMessageBubbleProps {
  message: ChatMessage;
  onSelectCitation?: (citation: CitationSource) => void;
  userInitial?: string;
}

export function ChatMessageBubble({
  message,
  onSelectCitation,
  userInitial = "U",
}: ChatMessageBubbleProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (message.role === "user") {
    return (
      <div className="flex justify-end gap-3 max-w-3xl w-full mx-auto my-3 px-4">
        <div className="max-w-xl rounded-2xl rounded-tr-xs bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 px-4 py-3 text-xs sm:text-sm font-medium leading-relaxed shadow-xs">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        <div className="h-7 w-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
          {userInitial}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start gap-3 max-w-3xl w-full mx-auto my-4 px-4">
      <div className="h-7 w-7 rounded-xl bg-amber-100/80 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900/50 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
        <Sparkles className="h-3.5 w-3.5" />
      </div>

      <div className="flex-1 space-y-2 min-w-0">
        <div className="rounded-2xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#141210] p-4 sm:p-5 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed shadow-xs space-y-3">
          <div className="whitespace-pre-wrap">
            {renderContentWithCitations(message.content, message.citations, onSelectCitation)}
          </div>

          {message.citations && message.citations.length > 0 && (
            <CitationPillsBar
              citations={message.citations}
              onSelectCitation={onSelectCitation}
            />
          )}
        </div>

        <div className="flex items-center justify-end px-1 text-[11px] text-stone-400">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 hover:text-stone-700 dark:hover:text-stone-200 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" />
                <span className="text-emerald-600">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
