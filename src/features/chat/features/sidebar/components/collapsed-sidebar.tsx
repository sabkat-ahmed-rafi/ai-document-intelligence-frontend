"use client";

import React from "react";
import {
  Plus,
  ChevronRight,
  LogOut,
  Files,
  Settings,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CollapsedSidebarProps {
  currentView: "chat" | "library";
  onToggleCollapse: () => void;
  onNewChat: () => void;
  onSwitchView: (view: "chat" | "library") => void;
  onOpenSettings: () => void;
  onLogout: () => void;
}

export function CollapsedSidebar({
  currentView,
  onToggleCollapse,
  onNewChat,
  onSwitchView,
  onOpenSettings,
  onLogout,
}: CollapsedSidebarProps) {
  return (
    <aside className="w-16 shrink-0 h-screen sticky top-0 flex flex-col items-center justify-between py-4 border-r border-stone-200/80 dark:border-stone-800/80 bg-[#F4EFE6]/70 dark:bg-[#0C0A09]/90 backdrop-blur-md z-30">
      <div className="flex flex-col items-center gap-3 w-full">
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Expand sidebar"
          className="p-2 rounded-xl text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          title="Expand sidebar"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onNewChat}
          aria-label="New chat"
          className="h-10 w-10 rounded-xl bg-amber-600 hover:bg-amber-500 text-white flex items-center justify-center shadow-xs transition-[background-color,transform] active:scale-[0.96] cursor-pointer"
          title="New chat"
        >
          <Plus className="h-5 w-5" />
        </button>

        <div className="h-px w-8 bg-stone-300/80 dark:bg-stone-800 my-1" />

        <button
          type="button"
          onClick={() => onSwitchView("chat")}
          aria-label="Chat"
          title="Chat"
          className={cn(
            "p-2 rounded-xl transition-colors cursor-pointer",
            currentView === "chat"
              ? "bg-stone-200/80 dark:bg-stone-800 text-amber-700 dark:text-amber-400"
              : "text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800"
          )}
        >
          <MessageSquare className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => onSwitchView("library")}
          aria-label="Library"
          title="Library"
          className={cn(
            "p-2 rounded-xl transition-colors cursor-pointer",
            currentView === "library"
              ? "bg-stone-200/80 dark:bg-stone-800 text-amber-700 dark:text-amber-400"
              : "text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800"
          )}
        >
          <Files className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Account settings"
          className="p-2 rounded-xl text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          title="Account settings"
        >
          <Settings className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onLogout}
          aria-label="Sign out"
          className="p-2 rounded-xl text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
          title="Sign out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
