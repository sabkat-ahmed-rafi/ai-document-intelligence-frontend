"use client";

import React from "react";
import { Plus, MessageSquare, ChevronLeft, Files, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useChatSidebar } from "../hooks/use-chat-sidebar";
import { CollapsedSidebar } from "./collapsed-sidebar";
import { SidebarCollections } from "./sidebar-collections";
import { SidebarThreadItem } from "./sidebar-thread-item";
import { SidebarUserFooter } from "./sidebar-user-footer";

interface ChatSidebarProps {
  currentView: "chat" | "library";
  activeThreadId?: string;
  onSelectThread: (threadId: string) => void;
  onNewChat: () => void;
  activeCollectionId?: string;
  onSelectCollection: (collectionId?: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onSwitchView: (view: "chat" | "library") => void;
  onOpenSettings: () => void;
  userEmail?: string;
  userDisplayName?: string;
  onLogout: () => void;
}

export function ChatSidebar({
  currentView,
  activeThreadId,
  onSelectThread,
  onNewChat,
  activeCollectionId,
  onSelectCollection,
  isCollapsed,
  onToggleCollapse,
  onSwitchView,
  onOpenSettings,
  userEmail,
  userDisplayName,
  onLogout,
}: ChatSidebarProps) {
  const { threads, collections, isThreadsLoading, handleRename, handleDelete } =
    useChatSidebar(activeThreadId, onNewChat);

  if (isCollapsed) {
    return (
      <CollapsedSidebar
        currentView={currentView}
        onToggleCollapse={onToggleCollapse}
        onNewChat={onNewChat}
        onSwitchView={onSwitchView}
        onOpenSettings={onOpenSettings}
        onLogout={onLogout}
      />
    );
  }

  return (
    <aside className="w-72 shrink-0 h-screen sticky top-0 flex flex-col justify-between border-r border-stone-200/80 dark:border-stone-800/80 bg-[#FAF8F5]/95 dark:bg-[#100E0C]/95 backdrop-blur-md z-30">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 flex items-center justify-center shadow-xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-bold text-sm tracking-tight text-stone-900 dark:text-stone-100">
              DocIntel <span className="text-amber-600 font-normal">AI</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        <Button onClick={onNewChat} className="w-full justify-between h-10 px-3.5 text-xs font-semibold">
          <span className="flex items-center gap-2">
            <Plus className="h-4 w-4 text-amber-500" />
            <span>New chat</span>
          </span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-stone-800 dark:bg-stone-200 text-stone-300 dark:text-stone-700 rounded border border-stone-700 dark:border-stone-300/80">
            ⌘K
          </kbd>
        </Button>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-200/60 dark:bg-stone-900/80 text-xs font-medium">
          {(["chat", "library"] as const).map((view) => (
            <button
              key={view}
              type="button"
              onClick={() => onSwitchView(view)}
              className={cn(
                "py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
                currentView === view
                  ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-2xs font-semibold"
                  : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
              )}
            >
              {view === "chat" ? <MessageSquare className="h-3.5 w-3.5 text-amber-600" /> : <Files className="h-3.5 w-3.5" />}
              <span>{view === "chat" ? "Chat" : "Library"}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 space-y-5 text-xs">
        <SidebarCollections
          collections={collections}
          activeCollectionId={activeCollectionId}
          onSelectCollection={onSelectCollection}
        />

        <div className="space-y-1.5">
          <div className="px-2 text-[11px] font-medium text-stone-400 dark:text-stone-500">
            Recent chats
          </div>

          {isThreadsLoading ? (
            <div className="space-y-1.5 px-2 py-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-7 rounded-lg bg-stone-200/60 dark:bg-stone-800/60 animate-pulse" />
              ))}
            </div>
          ) : threads.length === 0 ? (
            <div className="px-2 py-4 text-center text-stone-400 dark:text-stone-500 text-[11px]">
              No chats yet. Start one above.
            </div>
          ) : (
            <div className="space-y-0.5">
              {threads.map((thread) => (
                <SidebarThreadItem
                  key={thread.id}
                  thread={thread}
                  isActive={currentView === "chat" && activeThreadId === thread.id}
                  onSelect={onSelectThread}
                  onRename={handleRename}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <SidebarUserFooter
        userDisplayName={userDisplayName}
        userEmail={userEmail}
        onOpenSettings={onOpenSettings}
        onLogout={onLogout}
      />
    </aside>
  );
}
