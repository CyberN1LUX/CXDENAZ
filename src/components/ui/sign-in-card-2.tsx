import { Link } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Eye, EyeClosed, Lock, Mail, User } from "lucide-react";
import React, { useState, type FormEvent } from "react";

import { LogoMark } from "@/components/site/logo";
import { cn } from "@/lib/utils";

function CardInput({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 rounded-xl border border-transparent bg-white/5 px-3 py-1 text-sm text-white shadow-xs outline-none transition-all duration-300 placeholder:text-white/35 focus:border-[#8D9CFF]/60 focus:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 fill-current">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 fill-current">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

type FocusedField = "name" | "email" | "password" | null;
export type OAuthProviderId = "google" | "github" | "discord";

export interface SignInCardProps {
  mode: "login" | "signup";
  busy?: boolean;
  error?: string;
  onEmailSubmit?: (payload: { name: string; email: string; password: string; rememberMe: boolean }) => Promise<void> | void;
  onOAuth?: (provider: OAuthProviderId) => Promise<void> | void;
  onForgotPassword?: (email: string) => Promise<void> | void;
}

export function SignInCard({
  mode = "login",
  busy = false,
  error = "",
  onEmailSubmit,
  onOAuth,
  onForgotPassword,
}: SignInCardProps) {
  const signup = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedInput, setFocusedInput] = useState<FocusedField>(null);
  const [rememberMe, setRememberMe] = useState(true);
  const [localBusy, setLocalBusy] = useState(false);

  const loading = busy || localBusy;

  // 3D tilt following pointer (adapted from 21st.dev sign-in-card-2)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [8, -8]);
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!onEmailSubmit) return;
    setLocalBusy(true);
    try {
      await onEmailSubmit({ name, email, password, rememberMe });
    } finally {
      setLocalBusy(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-[calc(100svh-8rem)] w-full items-center justify-center overflow-hidden bg-[#060821] px-4 py-14 sm:py-20">
        {/* CXDENAZ cobalt + periwinkle atmospheric glow */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2233FF]/30 via-[#0C1033]/85 to-[#060821]" />

        {/* Subtle noise texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-soft-light"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Animated radial glows */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[56vh] w-[110vh] -translate-x-1/2 rounded-b-[50%] bg-[#2233FF]/25 blur-[90px]" />
        <motion.div
          className="pointer-events-none absolute left-1/2 top-0 h-[52vh] w-[88vh] -translate-x-1/2 rounded-b-full bg-[#8D9CFF]/20 blur-[70px]"
          animate={{ opacity: [0.16, 0.34, 0.16], scale: [0.97, 1.03, 0.97] }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
        />
        <motion.div
          className="pointer-events-none absolute bottom-0 left-1/2 h-[65vh] w-[80vh] -translate-x-1/2 rounded-t-full bg-[#12D0FF]/12 blur-[80px]"
          animate={{ opacity: [0.22, 0.4, 0.22], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, repeatType: "mirror", delay: 1 }}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative z-10 w-full max-w-[420px]"
          style={{ perspective: 1500 }}
        >
          <motion.div
            className="relative"
            style={{ rotateX, rotateY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ z: 10 }}
          >
            <div className="group relative">
              {/* Outer subtle pulse glow */}
              <motion.div
                className="pointer-events-none absolute -inset-[1px] rounded-[22px]"
                animate={{
                  boxShadow: [
                    "0 0 18px 2px rgba(141,156,255,0.12)",
                    "0 0 28px 6px rgba(34,51,255,0.22)",
                    "0 0 18px 2px rgba(141,156,255,0.12)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" }}
              />

              {/* Traveling light beam border */}
              <div className="pointer-events-none absolute -inset-[1px] overflow-hidden rounded-[22px]">
                <motion.div
                  className="absolute left-0 top-0 h-[2.5px] w-[50%] bg-gradient-to-r from-transparent via-[#8D9CFF] to-transparent"
                  animate={{ left: ["-50%", "100%"], opacity: [0.35, 0.9, 0.35] }}
                  transition={{ left: { duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.8 }, opacity: { duration: 1.4, repeat: Infinity, repeatType: "mirror" } }}
                />
                <motion.div
                  className="absolute right-0 top-0 h-[50%] w-[2.5px] bg-gradient-to-b from-transparent via-[#12D0FF] to-transparent"
                  animate={{ top: ["-50%", "100%"], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ top: { duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.8, delay: 0.7 }, opacity: { duration: 1.4, repeat: Infinity, repeatType: "mirror", delay: 0.7 } }}
                />
                <motion.div
                  className="absolute bottom-0 right-0 h-[2.5px] w-[50%] bg-gradient-to-r from-transparent via-[#41EF96] to-transparent"
                  animate={{ right: ["-50%", "100%"], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ right: { duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.8, delay: 1.4 }, opacity: { duration: 1.4, repeat: Infinity, repeatType: "mirror", delay: 1.4 } }}
                />
                <motion.div
                  className="absolute bottom-0 left-0 h-[50%] w-[2.5px] bg-gradient-to-b from-transparent via-[#8D9CFF] to-transparent"
                  animate={{ bottom: ["-50%", "100%"], opacity: [0.35, 0.85, 0.35] }}
                  transition={{ bottom: { duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.8, delay: 2.1 }, opacity: { duration: 1.4, repeat: Infinity, repeatType: "mirror", delay: 2.1 } }}
                />
              </div>

              {/* Glass card surface */}
              <div className="relative overflow-hidden rounded-[22px] border border-[#8D9CFF]/25 bg-[#0C1033]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
                {/* Subtle diagonal grid pattern */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.035]"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #F2F4FF 0.5px, transparent 0.5px), linear-gradient(45deg, #F2F4FF 0.5px, transparent 0.5px)",
                    backgroundSize: "30px 30px",
                  }}
                />

                {/* Logo & heading */}
                <div className="relative mb-6 space-y-1.5 text-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", duration: 0.7 }}
                    className="mx-auto mb-3 flex w-fit items-center justify-center rounded-2xl border border-[#8D9CFF]/25 bg-[#060821]/70 p-2 shadow-lg"
                  >
                    <LogoMark size={40} title="CXDENAZ" />
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    className="font-display text-2xl font-extrabold tracking-tight text-[#F2F4FF]"
                  >
                    {signup ? "Create your account" : "Welcome Back"}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xs text-[#8A90BD]"
                  >
                    {signup ? "One account for every bot you host on CXDENAZ." : "Sign in to manage your bots and servers."}
                  </motion.p>
                </div>

                {/* Email & Password Form */}
                <form onSubmit={(e) => void handleSubmit(e)} className="relative space-y-3.5" noValidate>
                  {signup && (
                    <motion.div className="relative" whileHover={{ scale: 1.005 }} transition={{ type: "spring", stiffness: 400, damping: 28 }}>
                      <div className="relative flex items-center overflow-hidden rounded-xl">
                        <User
                          aria-hidden="true"
                          className={cn("pointer-events-none absolute left-3.5 size-4 transition-colors", focusedInput === "name" ? "text-[#12D0FF]" : "text-white/40")}
                        />
                        <label htmlFor="auth-name" className="sr-only">
                          Display name
                        </label>
                        <CardInput
                          id="auth-name"
                          type="text"
                          placeholder="Your name"
                          autoComplete="name"
                          maxLength={60}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onFocus={() => setFocusedInput("name")}
                          onBlur={() => setFocusedInput(null)}
                          className="pl-10 pr-3"
                        />
                        {focusedInput === "name" && (
                          <motion.div layoutId="cx-input-highlight" className="pointer-events-none absolute inset-0 -z-10 bg-[#2233FF]/10" />
                        )}
                      </div>
                    </motion.div>
                  )}

                  <motion.div className="relative" whileHover={{ scale: 1.005 }} transition={{ type: "spring", stiffness: 400, damping: 28 }}>
                    <div className="relative flex items-center overflow-hidden rounded-xl">
                      <Mail
                        aria-hidden="true"
                        className={cn("pointer-events-none absolute left-3.5 size-4 transition-colors", focusedInput === "email" ? "text-[#12D0FF]" : "text-white/40")}
                      />
                      <label htmlFor="auth-email" className="sr-only">
                        Email address
                      </label>
                      <CardInput
                        id="auth-email"
                        type="email"
                        placeholder="Email address"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusedInput("email")}
                        onBlur={() => setFocusedInput(null)}
                        className="pl-10 pr-3"
                      />
                      {focusedInput === "email" && (
                        <motion.div layoutId="cx-input-highlight" className="pointer-events-none absolute inset-0 -z-10 bg-[#2233FF]/10" />
                      )}
                    </div>
                  </motion.div>

                  <motion.div className="relative" whileHover={{ scale: 1.005 }} transition={{ type: "spring", stiffness: 400, damping: 28 }}>
                    <div className="relative flex items-center overflow-hidden rounded-xl">
                      <Lock
                        aria-hidden="true"
                        className={cn("pointer-events-none absolute left-3.5 size-4 transition-colors", focusedInput === "password" ? "text-[#12D0FF]" : "text-white/40")}
                      />
                      <label htmlFor="auth-password" className="sr-only">
                        Password
                      </label>
                      <CardInput
                        id="auth-password"
                        type={showPassword ? "text" : "password"}
                        placeholder={signup ? "Password (min. 6 characters)" : "Password"}
                        autoComplete={signup ? "new-password" : "current-password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setFocusedInput("password")}
                        onBlur={() => setFocusedInput(null)}
                        className="pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 cursor-pointer text-white/45 transition-colors hover:text-white"
                      >
                        {showPassword ? <Eye className="size-4" aria-hidden="true" /> : <EyeClosed className="size-4" aria-hidden="true" />}
                      </button>
                      {focusedInput === "password" && (
                        <motion.div layoutId="cx-input-highlight" className="pointer-events-none absolute inset-0 -z-10 bg-[#2233FF]/10" />
                      )}
                    </div>
                  </motion.div>

                  {!signup && (
                    <div className="flex items-center justify-between pt-0.5 text-xs">
                      <label htmlFor="remember-me" className="flex cursor-pointer items-center gap-2 text-[#8A90BD] transition-colors hover:text-[#F2F4FF]">
                        <span className="relative grid size-4 place-items-center">
                          <input
                            id="remember-me"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={() => setRememberMe((r) => !r)}
                            className="size-4 cursor-pointer appearance-none rounded border border-white/25 bg-white/5 transition-colors checked:border-[#8D9CFF] checked:bg-[#2233FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8D9CFF]"
                          />
                          {rememberMe && (
                            <motion.svg
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              viewBox="0 0 24 24"
                              className="pointer-events-none absolute size-3 fill-none stroke-white stroke-[3]"
                            >
                              <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
                            </motion.svg>
                          )}
                        </span>
                        Remember me
                      </label>
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => void onForgotPassword?.(email)}
                        className="cursor-pointer text-[#8A90BD] transition-colors hover:text-[#F2F4FF] disabled:opacity-50"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                      {error}
                    </p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    disabled={loading}
                    className="group/button relative mt-1 flex h-11 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[#2233FF] text-sm font-extrabold uppercase tracking-[0.04em] text-white shadow-[0_12px_28px_-10px_#2233FF] transition-colors hover:bg-[#3243FF] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.span
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="size-4 animate-spin rounded-full border-2 border-white/70 border-t-transparent"
                          aria-label="Working"
                        />
                      ) : (
                        <motion.span
                          key="text"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-1.5"
                        >
                          {signup ? "Create account" : "Sign in"}
                          <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="relative my-5 flex items-center">
                  <div className="flex-grow border-t border-white/10" />
                  <span className="mx-3 font-mono text-[10.5px] uppercase tracking-widest text-[#8A90BD]">or continue with</span>
                  <div className="flex-grow border-t border-white/10" />
                </div>

                {/* OAuth providers: Google, GitHub, Discord */}
                <div className="relative grid gap-2.5">
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    type="button"
                    disabled={loading}
                    onClick={() => void onOAuth?.("google")}
                    className="flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-[#F2F4FF] transition-colors hover:border-[#8D9CFF]/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    <GoogleIcon />
                    {signup ? "Sign up with Google" : "Continue with Google"}
                  </motion.button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      type="button"
                      disabled={loading}
                      onClick={() => void onOAuth?.("github")}
                      className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-[#F2F4FF] transition-colors hover:border-[#8D9CFF]/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      <GitHubIcon />
                      GitHub
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      type="button"
                      disabled={loading}
                      onClick={() => void onOAuth?.("discord")}
                      className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-[#F2F4FF] transition-colors hover:border-[#8D9CFF]/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      <DiscordIcon />
                      Discord
                    </motion.button>
                  </div>
                </div>

                {/* Toggle login / signup */}
                <p className="relative mt-5 text-center text-xs text-[#8A90BD]">
                  {signup ? "Already have an account? " : "Don't have an account? "}
                  <Link
                    to={signup ? "/login" : "/signup"}
                    className="font-semibold text-[#F2F4FF] underline-offset-4 transition-colors hover:text-[#12D0FF] hover:underline"
                  >
                    {signup ? "Log in" : "Sign up"}
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}

/** Alias kept for 21st.dev component convention. */
export { SignInCard as Component };
