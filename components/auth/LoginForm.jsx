"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FiLock, FiLogIn, FiMail } from "react-icons/fi";
import AuthShell from "@/components/auth/AuthShell";
import FormField from "@/components/auth/FormField";
import { getErrorMessage } from "@/lib/api";
import { signIn } from "@/lib/auth-client";
import { isValidEmail, safeRedirect } from "@/lib/validation";

export default function LoginForm({ redirectTo = "/" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const target = safeRedirect(redirectTo);
  const registerHref = target === "/" ? "/register" : `/register?redirect=${encodeURIComponent(target)}`;

  const validate = () => {
    const nextErrors = {};

    if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
      nextErrors.password = "Please enter your password.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);
    const { error } = await signIn.email({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      const message = getErrorMessage(
        error,
        "Login failed. Please check your email and password."
      );
      setServerError(message);
      toast.error(message);
      return;
    }

    toast.success("Welcome back to CommunityCare.");
    router.push(target);
    router.refresh();
  };

  const handleGoogleLogin = async () => {
    setServerError("");
    setGoogleLoading(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: target,
    });

    if (error) {
      const message = getErrorMessage(
        error,
        "Google login could not start. Please try again."
      );
      setGoogleLoading(false);
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <AuthShell
      icon={FiLogIn}
      title="Welcome back"
      subtitle="Sign in to create, join and manage community service events."
      footer={
        <p className="text-base-content/70">
          New to CommunityCare?{" "}
          <Link href={registerHref} className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={googleLoading || loading}
        className="btn btn-outline w-full gap-2"
      >
        {googleLoading ? (
          <span className="loading loading-spinner loading-sm" />
        ) : (
          <FcGoogle className="text-xl" />
        )}
        {googleLoading ? "Connecting to Google..." : "Continue with Google"}
      </button>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-base-300" />
        <span className="text-xs font-medium uppercase tracking-wider text-base-content/50">
          or use email
        </span>
        <div className="h-px flex-1 bg-base-300" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          icon={FiMail}
          error={errors.email}
          autoComplete="email"
          disabled={loading || googleLoading}
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Your password"
          icon={FiLock}
          error={errors.password}
          autoComplete="current-password"
          disabled={loading || googleLoading}
        />

        {serverError ? (
          <p className="rounded-lg bg-error/10 px-3 py-2 text-sm text-error">{serverError}</p>
        ) : null}

        <button
          type="submit"
          disabled={loading || googleLoading}
          className="btn btn-primary w-full"
        >
          {loading ? <span className="loading loading-spinner loading-sm" /> : null}
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </AuthShell>
  );
}
