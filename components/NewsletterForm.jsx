"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiSend } from "react-icons/fi";
import { isValidEmail } from "@/lib/validation";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("You are on the list. Thank you for supporting CommunityCare.");
    setEmail("");
  };

  return (
    <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content">
          <FiMail className="text-lg" />
        </span>
        <div>
          <p className="font-bold text-white">Community updates</p>
          <p className="text-sm text-white/60">One short email, no spam.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label className="input flex w-full items-center gap-2 border-white/20 bg-white/10 text-white">
          <FiMail className="text-white/50" />
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            aria-label="Email address for newsletter"
            className="grow bg-transparent text-white placeholder:text-white/45"
          />
        </label>
        <button type="submit" className="btn btn-primary shrink-0 gap-2">
          <FiSend />
          Subscribe
        </button>
      </form>

      <p className="mt-3 text-xs text-white/50">
        Event announcements and volunteer stories, sent only when there is something worth sharing.
      </p>
    </div>
  );
}
