import { useState } from "react";
import { toast } from "sonner";

import { SignInCard, type OAuthProviderId } from "@/components/ui/sign-in-card-2";
import {
  requestPasswordReset,
  signInWithEmailPassword,
  signInWithGoogle,
  signInWithOAuthProvider,
  signUpWithEmailPassword,
} from "@/lib/api";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const after: "/dashboard" | "/new" = mode === "signup" ? "/new" : "/dashboard";

  const handleOAuth = async (provider: OAuthProviderId) => {
    setError("");
    setBusy(true);
    try {
      if (provider === "google") {
        await signInWithGoogle(after);
      } else {
        await signInWithOAuthProvider(provider, after);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : `${provider} sign-in did not finish. Please try again.`;
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async ({ name, email, password }: { name: string; email: string; password: string }) => {
    setError("");
    setBusy(true);
    try {
      if (mode === "signup") {
        const res = await signUpWithEmailPassword(name, email, password, after);
        if (res === "confirm-email") {
          toast.success("Account created! Check your email to confirm and sign in.");
        } else {
          toast.success("Welcome to CXDENAZ!");
        }
      } else {
        await signInWithEmailPassword(email, password, after);
        toast.success("Signed in!");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not complete sign-in. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async (email: string) => {
    setError("");
    setBusy(true);
    try {
      await requestPasswordReset(email);
      toast.success("Password reset link sent to your email.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not send reset email.";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SignInCard
      mode={mode}
      busy={busy}
      error={error}
      onEmailSubmit={handleEmailSubmit}
      onOAuth={handleOAuth}
      onForgotPassword={handleForgotPassword}
    />
  );
}
