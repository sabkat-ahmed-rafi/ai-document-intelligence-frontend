"use client";

import React, { useState } from "react";
import { User as UserIcon, KeyRound, ShieldCheck } from "lucide-react";
import { useAuth } from "../hooks/use-auth";
import { ChangePasswordForm } from "./change-password-form";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AccountSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AccountSettingsModal({ isOpen, onClose }: AccountSettingsModalProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");

  if (!user) return null;

  const displayName = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.email;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Account Settings"
      subtitle={user.email}
      size="sm"
      icon={
        <div className="h-9 w-9 rounded-xl bg-amber-100/70 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
          <UserIcon className="h-4 w-4" />
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-200/60 dark:bg-stone-900 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={cn(
              "py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
              activeTab === "profile"
                ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 font-semibold shadow-2xs"
                : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
            )}
          >
            <UserIcon className="h-3.5 w-3.5" />
            <span>Profile</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={cn(
              "py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
              activeTab === "security"
                ? "bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 font-semibold shadow-2xs"
                : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
            )}
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>Security</span>
          </button>
        </div>

        {activeTab === "profile" ? (
          <div className="space-y-4 text-xs">
            <dl className="space-y-2.5">
              <div className="flex justify-between py-1.5 border-b border-stone-100 dark:border-stone-800/60">
                <dt className="text-stone-500">Full name</dt>
                <dd className="font-semibold text-stone-900 dark:text-stone-100">{displayName}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-stone-100 dark:border-stone-800/60">
                <dt className="text-stone-500">Email</dt>
                <dd className="text-stone-900 dark:text-stone-100">{user.email}</dd>
              </div>
              <div className="flex justify-between py-1.5">
                <dt className="text-stone-500">Account status</dt>
                <dd className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified
                </dd>
              </div>
            </dl>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveTab("security")}
              className="w-full gap-2 text-xs"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Change password
            </Button>
          </div>
        ) : (
          <ChangePasswordForm
            onSuccess={() => setActiveTab("profile")}
            onCancel={() => setActiveTab("profile")}
          />
        )}
      </div>
    </Modal>
  );
}
