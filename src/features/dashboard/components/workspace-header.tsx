"use client";

import React from "react";
import { Menu, Sparkles, ArrowLeft, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

interface WorkspaceHeaderProps {
  currentView: "chat" | "library";
  activeThreadId?: string;
  isSidebarCollapsed: boolean;
  onExpandSidebar: () => void;
  onReturnToChat: () => void;
  onOpenUpload: () => void;
}

export function WorkspaceHeader({
  currentView,
  activeThreadId,
  isSidebarCollapsed,
  onExpandSidebar,
  onReturnToChat,
  onOpenUpload,
}: WorkspaceHeaderProps) {
  return (
    <header className="h-14 shrink-0 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF8F5]/85 dark:bg-[#0C0A09]/85 backdrop-blur-md px-4 flex items-center justify-between z-20">
      <div className="flex items-center gap-3 min-w-0">
        {isSidebarCollapsed && (
          <button
            type="button"
            onClick={onExpandSidebar}
            aria-label="Expand sidebar"
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            title="Expand sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>
        )}

        <div className="flex items-center gap-2 truncate">
          {currentView === "chat" ? (
            <>
              <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-500 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold truncate text-stone-900 dark:text-stone-100">
                {activeThreadId ? "Document chat" : "New chat"}
              </span>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onReturnToChat}
                aria-label="Back to chat"
                className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors cursor-pointer"
                title="Back to chat"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100">
                Document library
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Button size="sm" onClick={onOpenUpload} className="gap-1.5 text-xs shadow-xs">
          <UploadCloud className="h-3.5 w-3.5" />
          <span>Upload</span>
        </Button>

        <ThemeToggle />
      </div>
    </header>
  );
}
