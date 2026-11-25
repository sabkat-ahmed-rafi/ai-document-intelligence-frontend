"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthCard } from "../../../components/auth-card";
import { AuthErrorBanner } from "../../../components/auth-error-banner";
import { usePasswordReset, ResetStep } from "../hooks/use-password-reset";
import {
  EmailStep,
  VerifyCodeStep,
  NewPasswordStep,
  ResetSuccessStep,
} from "./password-reset-steps";

const STEP_COPY: Record<ResetStep, { title: string; subtitle: (email: string) => string }> = {
  EMAIL: {
    title: "Reset your password",
    subtitle: () => "Enter your email address to receive a 6-digit recovery code.",
  },
  VERIFY_CODE: {
    title: "Enter verification code",
    subtitle: (email) => `We sent a 6-digit verification code to ${email}.`,
  },
  NEW_PASSWORD: {
    title: "Create a new password",
    subtitle: () => "Choose a password with at least 6 characters.",
  },
  SUCCESS: {
    title: "Password updated",
    subtitle: () => "You can now sign in with your new password.",
  },
};

export function ForgotPasswordForm() {
  const state = usePasswordReset();
  const copy = STEP_COPY[state.step];

  return (
    <AuthCard
      title={copy.title}
      subtitle={copy.subtitle(state.email)}
      footer={
        <p>
          <Link
            href="/login"
            className="font-medium text-amber-700 hover:text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="h-3 w-3" /> Back to sign in
          </Link>
        </p>
      }
    >
      <div className="space-y-4">
        <AuthErrorBanner error={state.serverError} onDismiss={state.clearError} />

        {state.step === "EMAIL" && (
          <EmailStep form={state.emailForm} onSubmit={state.handleRequestCode} />
        )}

        {state.step === "VERIFY_CODE" && (
          <VerifyCodeStep
            form={state.verifyForm}
            onSubmit={state.handleVerifyCode}
            onChangeEmail={() => state.setStep("EMAIL")}
            onResend={state.handleResendCode}
          />
        )}

        {state.step === "NEW_PASSWORD" && (
          <NewPasswordStep
            form={state.resetForm}
            showPassword={state.showPassword}
            onTogglePassword={state.toggleShowPassword}
            onSubmit={state.handleResetPassword}
          />
        )}

        {state.step === "SUCCESS" && <ResetSuccessStep onSignIn={state.goToLogin} />}
      </div>
    </AuthCard>
  );
}
