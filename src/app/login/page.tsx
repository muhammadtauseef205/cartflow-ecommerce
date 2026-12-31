"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Moon,
  ShoppingBag,
  Sun,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ApiClientError } from "@/lib/api";

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    authReady,
    user,
    signIn,
    signUp,
    enterGuestMode,
  } = useStore();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isDark = theme === "dark";

  // Already signed in -> go straight to the storefront
  useEffect(() => {
    if (authReady && user) {
      router.replace("/");
    }
  }, [authReady, user, router]);

  function validateClient(): boolean {
    const errors: FieldErrors = {};

    if (mode === "register" && name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!EMAIL_RE.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (mode === "login") {
      if (!password) {
        errors.password = "Please enter your password.";
      }
    } else {
      if (password.length < 8) {
        errors.password = "Password must be at least 8 characters.";
      } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(password)) {
        errors.password =
          "Password must include an uppercase letter, lowercase letter, and a number.";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function applyApiError(err: unknown) {
    if (err instanceof ApiClientError) {
      if (err.fieldErrors) {
        setFieldErrors({
          name: err.fieldErrors.name?.[0],
          email: err.fieldErrors.email?.[0],
          password: err.fieldErrors.password?.[0],
        });
      }
      if (err.code === "INVALID_CREDENTIALS") {
        setFormError("Incorrect email or password. Please try again.");
      } else if (err.code === "EMAIL_ALREADY_REGISTERED") {
        setFieldErrors({ email: "An account with this email already exists." });
        setFormError("Try logging in instead or use a different email address.");
      } else if (err.code === "AUTH_RATE_LIMIT_EXCEEDED") {
        setFormError("Too many login attempts. Please wait a few minutes and try again.");
      } else if (err.code === "NETWORK_ERROR") {
        setFormError(err.message);
      } else {
        setFormError(err.message);
      }
      return;
    }

    setFormError(
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again.",
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      if (mode === "login") {
        await signIn(email.trim(), password);
      } else {
        await signUp(name.trim(), email.trim(), password);
      }
      router.replace("/");
    } catch (err) {
      applyApiError(err);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDemoSignIn() {
    setFormError(null);
    setFieldErrors({});
    setSubmitting(true);
    try {
      await signIn("demo@cartflow.dev", "Demo1234!");
      router.replace("/");
    } catch (err) {
      applyApiError(err);
    } finally {
      setSubmitting(false);
    }
  }

  function handleBrowseAsGuest() {
    enterGuestMode();
    router.replace("/");
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[#fafafa] text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100">
      {/* Minimal Top Bar */}
      <header className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 font-mono text-xs font-bold text-white shadow-sm">
            CF
          </span>
          <span>CartFlow</span>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
        >
          {isDark ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Main Split Sign-In Stage */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-2xl shadow-zinc-900/[0.06] dark:border-zinc-800 dark:bg-zinc-950 lg:grid-cols-12">
          {/* Left Brand Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-zinc-950 via-indigo-950 to-slate-900 p-6 text-white lg:col-span-5 lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl"
            />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200">
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                CartFlow Store
              </span>
              <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Precision hardware for modern desks.
              </h1>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Log in to access your shopping bag across devices, save
                favorites, apply promo codes, and view your order history.
              </p>
            </div>

            <div className="relative z-10 mt-6 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-300">
              <p className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Free express shipping on orders over $150
              </p>
              <p className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Promo codes FLOW10, SAVE20 &amp; FREESHIP available
              </p>
              <p className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                2-year CartFlow hardware care included
              </p>
            </div>
          </div>

          {/* Right Auth Form */}
          <div className="p-6 sm:p-7 lg:col-span-7">
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
              {mode === "login" ? "Log in to your account" : "Create an account"}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
              {mode === "login"
                ? "Enter your email and password to enter the store."
                : "Get started in seconds with a personal CartFlow account."}
            </p>

            {/* Tab Switch */}
            <div className="mt-4 grid grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 text-xs font-semibold dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setFormError(null);
                  setFieldErrors({});
                }}
                className={`cursor-pointer rounded-lg py-2 transition-colors ${
                  mode === "login"
                    ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400"
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setFormError(null);
                  setFieldErrors({});
                }}
                className={`cursor-pointer rounded-lg py-2 transition-colors ${
                  mode === "register"
                    ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400"
                }`}
              >
                Create Account
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-3.5 space-y-3">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="signin-name"
                    className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="signin-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Alex Rivera"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2 text-sm outline-none transition-colors dark:bg-zinc-900 ${
                      fieldErrors.name
                        ? "border-rose-500 focus:border-rose-500"
                        : "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800 dark:focus:border-indigo-400"
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-[11px] leading-tight text-rose-600 dark:text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="signin-email"
                  className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`w-full rounded-xl border bg-white px-3.5 py-2 text-sm outline-none transition-colors dark:bg-zinc-900 ${
                    fieldErrors.email
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800 dark:focus:border-indigo-400"
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-[11px] leading-tight text-rose-600 dark:text-rose-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signin-password"
                  className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          password: undefined,
                        }));
                      }
                    }}
                    placeholder={
                      mode === "register"
                        ? "Min 8 chars, uppercase, lowercase & number"
                        : "Enter your password"
                    }
                    aria-invalid={Boolean(fieldErrors.password)}
                    className={`w-full rounded-xl border bg-white py-2 pr-10 pl-3.5 text-sm outline-none transition-colors dark:bg-zinc-900 ${
                      fieldErrors.password
                        ? "border-rose-500 focus:border-rose-500"
                        : "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800 dark:focus:border-indigo-400"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1 text-[11px] leading-tight text-rose-600 dark:text-rose-400">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:bg-indigo-500 disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>
                      {mode === "login" ? "Log In" : "Create Account"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Account & Guest Access */}
            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-zinc-200 pt-3.5 dark:border-zinc-800 sm:grid-cols-2">
              <button
                type="button"
                disabled={submitting}
                onClick={handleDemoSignIn}
                className="cursor-pointer rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-500/20 disabled:opacity-60 dark:text-indigo-300"
              >
                Demo Account
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handleBrowseAsGuest}
                className="cursor-pointer rounded-xl border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
              >
                Browse as Guest
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
