"use client";

import React from "react";
import { LogOut, Settings } from "lucide-react";

interface SidebarUserFooterProps {
  userDisplayName?: string;
  userEmail?: string;
  onOpenSettings: () => void;
  onLogout: () => void;
}

export function SidebarUserFooter({
  userDisplayName,
  userEmail,
  onOpenSettings,
  onLogout,
}: SidebarUserFooterProps) {
  const initial = (userDisplayName || userEmail || "U").charAt(0).toUpperCase();

  return (
    <div className="p-3 border-t border-stone-200/80 dark:border-stone-800/80 flex items-center justify-between gap-2">
      <button
        type="button"
        onClick={onOpenSettings}
        className="flex items-center gap-2 min-w-0 p-1.5 -ml-1 rounded-xl hover:bg-stone-200/60 dark:hover:bg-stone-800/80 transition-colors text-left flex-1 cursor-pointer"
        title="Account settings"
      >
        <div className="h-7 w-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">
            {userDisplayName || "User"}
          </p>
          <p className="text-[11px] text-stone-500 truncate">{userEmail}</p>
        </div>
        <Settings className="h-3.5 w-3.5 text-stone-400 shrink-0" />
      </button>

      <button
        type="button"
        onClick={onLogout}
        aria-label="Sign out"
        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
        title="Sign out"
      >
        <LogOut className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
