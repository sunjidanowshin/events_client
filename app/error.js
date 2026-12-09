"use client";

import Link from "next/link";
import { FiAlertTriangle, FiHome, FiRefreshCw } from "react-icons/fi";

export default function Error({ reset }) {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-base-200 px-4 py-20">
      <div className="w-full max-w-xl rounded-3xl border border-base-300 bg-base-100 p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-error/10 text-error">
          <FiAlertTriangle className="text-3xl" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-base-content sm:text-3xl">
          Something went wrong
        </h1>
        <p className="mt-3 text-base leading-7 text-base-content/65">
          We could not load this page. Please try again, or head back home and explore the events
          from there.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn btn-primary gap-2">
            <FiRefreshCw />
            Try again
          </button>
          <Link href="/" className="btn btn-outline gap-2">
            <FiHome />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
