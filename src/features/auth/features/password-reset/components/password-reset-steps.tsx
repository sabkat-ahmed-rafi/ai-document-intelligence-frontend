"use client";

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Mail, KeyRound, Lock, Eye, EyeOff, CheckCircle2, RotateCcw } from "lucide-react";
import {
  ForgotPasswordFormValues,
  VerifyResetCodeFormValues,
  ResetPasswordFormValues,
} from "../../../utils/auth-validation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function EmailStep({
  form,
  onSubmit,
}: {
  form: UseFormReturn<ForgotPasswordFormValues>;
  onSubmit: (values: ForgotPasswordFormValues) => void;
}) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Email address"
        type="email"
        placeholder="name@company.com"
        leftIcon={<Mail className="h-4 w-4" />}
        error={form.formState.errors.email?.message}
        {...form.register("email")}
      />
      <Button type="submit" className="w-full" size="lg" isLoading={form.formState.isSubmitting}>
        Send reset code
      </Button>
    </form>
  );
}

export function VerifyCodeStep({
  form,
  onSubmit,
  onChangeEmail,
  onResend,
}: {
  form: UseFormReturn<VerifyResetCodeFormValues>;
  onSubmit: (values: VerifyResetCodeFormValues) => void;
  onChangeEmail: () => void;
  onResend: () => void;
}) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="6-digit code"
        type="text"
        placeholder="123456"
        maxLength={6}
        className="text-center tracking-widest text-lg font-mono font-semibold"
        leftIcon={<KeyRound className="h-4 w-4" />}
        error={form.formState.errors.code?.message}
        {...form.register("code")}
      />
      <Button type="submit" className="w-full" size="lg" isLoading={form.formState.isSubmitting}>
        Verify code
      </Button>
      <div className="flex items-center justify-between text-xs pt-1">
        <button
          type="button"
          onClick={onChangeEmail}
          className="text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
        >
          Change email
        </button>
        <button
          type="button"
          onClick={onResend}
          className="text-amber-700 hover:text-amber-600 dark:text-amber-400 font-medium inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" /> Resend code
        </button>
      </div>
    </form>
  );
}

export function NewPasswordStep({
  form,
  showPassword,
  onTogglePassword,
  onSubmit,
}: {
  form: UseFormReturn<ResetPasswordFormValues>;
  showPassword: boolean;
  onTogglePassword: () => void;
  onSubmit: (values: ResetPasswordFormValues) => void;
}) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="New password"
        type={showPassword ? "text" : "password"}
        placeholder="At least 6 characters"
        leftIcon={<Lock className="h-4 w-4" />}
        rightIcon={
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer focus:outline-none"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        error={form.formState.errors.new_password?.message}
        {...form.register("new_password")}
      />
      <Input
        label="Confirm new password"
        type={showPassword ? "text" : "password"}
        placeholder="Re-enter new password"
        leftIcon={<Lock className="h-4 w-4" />}
        error={form.formState.errors.confirm_password?.message}
        {...form.register("confirm_password")}
      />
      <Button type="submit" className="w-full" size="lg" isLoading={form.formState.isSubmitting}>
        Update password
      </Button>
    </form>
  );
}

export function ResetSuccessStep({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="space-y-4 text-center py-2">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-6 w-6" />
      </div>
      <p className="text-sm text-stone-600 dark:text-stone-400">
        Your password has been updated. You can now sign in with your new password.
      </p>
      <Button type="button" className="w-full" size="lg" onClick={onSignIn}>
        Sign in now
      </Button>
    </div>
  );
}
