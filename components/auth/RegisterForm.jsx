"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiImage, FiLock, FiMail, FiUser, FiUserPlus } from "react-icons/fi";
import AuthShell from "@/components/auth/AuthShell";
import FormField from "@/components/auth/FormField";
import { getErrorMessage } from "@/lib/api";
import { signUp } from "@/lib/auth-client";
import {
  isValidEmail,
  isValidImageUrl,
  isValidPassword,
  passwordMessage,
  safeRedirect,
} from "@/lib/validation";

export default function RegisterForm({ redirectTo = "/" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const target = safeRedirect(redirectTo);
  const loginHref = target === "/" ? "/login" : `/login?redirect=${encodeURIComponent(target)}`;

  const validate = () => {
    const nextErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!isValidImageUrl(photoURL)) {
      nextErrors.photoURL = "Please enter a valid image URL starting with http.";
    }
    if (!isValidPassword(password)) {
      nextErrors.password = passwordMessage;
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
    const { error } = await signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      image: photoURL.trim() || undefined,
    });
    setLoading(false);

    if (error) {
      const message = getErrorMessage(error, "Registration failed. Please try again.");
      setServerError(message);
      toast.error(message);
      return;
    }

    toast.success("Account created. Welcome to CommunityCare.");
    router.push(target);
    router.refresh();
  };

  return (
    <AuthShell
      icon={FiUserPlus}
      title="Create your account"
      subtitle="Join a community of people who show up for local causes."
      footer={
        <p className="text-base-content/70">
          Already have an account?{" "}
          <Link href={loginHref} className="font-semibold text-primary hover:underline">
            Login here
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          label="Name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your full name"
          icon={FiUser}
          error={errors.name}
          autoComplete="name"
          disabled={loading}
        />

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
          disabled={loading}
        />

        <FormField
          label="Profile photo URL"
          name="photoURL"
          type="url"
          value={photoURL}
          onChange={(event) => setPhotoURL(event.target.value)}
          placeholder="https://example.com/my-photo.jpg"
          icon={FiImage}
          error={errors.photoURL}
          hint="Optional. If you leave it empty we will use your initial."
          autoComplete="url"
          disabled={loading}
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Create a password"
          icon={FiLock}
          error={errors.password}
          hint={passwordMessage}
          autoComplete="new-password"
          disabled={loading}
        />

        {serverError ? (
          <p className="rounded-lg bg-error/10 px-3 py-2 text-sm text-error">{serverError}</p>
        ) : null}

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? <span className="loading loading-spinner loading-sm" /> : null}
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
