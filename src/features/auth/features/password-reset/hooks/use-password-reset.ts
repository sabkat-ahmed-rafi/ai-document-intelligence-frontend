"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuth } from "../../../hooks/use-auth";
import {
  forgotPasswordSchema,
  verifyResetCodeSchema,
  resetPasswordSchema,
  ForgotPasswordFormValues,
  VerifyResetCodeFormValues,
  ResetPasswordFormValues,
} from "../../../utils/auth-validation";

export type ResetStep = "EMAIL" | "VERIFY_CODE" | "NEW_PASSWORD" | "SUCCESS";

export function usePasswordReset() {
  const router = useRouter();
  const { forgotPassword, verifyResetCode, resetPassword, isAuthenticated, isLoading } = useAuth();

  const [step, setStep] = useState<ResetStep>("EMAIL");
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  const emailForm = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const verifyForm = useForm<VerifyResetCodeFormValues>({
    resolver: zodResolver(verifyResetCodeSchema),
    defaultValues: { code: "" },
  });

  const resetForm = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { new_password: "", confirm_password: "" },
  });

  const handleRequestCode = async (values: ForgotPasswordFormValues) => {
    setServerError(null);
    try {
      await forgotPassword(values.email);
      setEmail(values.email);
      setStep("VERIFY_CODE");
      toast.success("Verification code sent. Check your email.");
    } catch (err: unknown) {
      setServerError(
        err instanceof Error ? err.message : "Failed to send reset code. Please try again."
      );
    }
  };

  const handleVerifyCode = async (values: VerifyResetCodeFormValues) => {
    setServerError(null);
    try {
      const token = await verifyResetCode(email, values.code);
      setResetToken(token);
      setStep("NEW_PASSWORD");
      toast.success("Code verified.");
    } catch (err: unknown) {
      setServerError(
        err instanceof Error ? err.message : "Invalid or expired verification code."
      );
    }
  };

  const handleResetPassword = async (values: ResetPasswordFormValues) => {
    setServerError(null);
    try {
      await resetPassword(resetToken, values.new_password);
      setStep("SUCCESS");
      toast.success("Password updated.");
    } catch (err: unknown) {
      setServerError(
        err instanceof Error ? err.message : "Failed to reset password. Please try again."
      );
    }
  };

  const handleResendCode = async () => {
    if (!email) return;
    setServerError(null);
    try {
      await forgotPassword(email);
      toast.success("A new verification code has been sent.");
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : "Failed to resend code.");
    }
  };

  return {
    step,
    setStep,
    email,
    serverError,
    clearError: () => setServerError(null),
    showPassword,
    toggleShowPassword: () => setShowPassword((prev) => !prev),
    emailForm,
    verifyForm,
    resetForm,
    handleRequestCode,
    handleVerifyCode,
    handleResetPassword,
    handleResendCode,
    goToLogin: () => router.push("/login"),
  };
}
