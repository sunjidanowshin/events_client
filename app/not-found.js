import Link from "next/link";
import { FiCompass, FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-base-200 px-4 py-20">
      <div className="w-full max-w-xl rounded-3xl border border-base-300 bg-base-100 p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <FiCompass className="text-3xl" />
        </span>
        <p className="mt-5 text-6xl font-extrabold tracking-tight text-primary">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-base-content sm:text-3xl">
          This page took a wrong turn
        </h1>
        <p className="mt-3 text-base leading-7 text-base-content/65">
          The page you are looking for does not exist, but there are still good causes waiting for
          you.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary gap-2">
            <FiHome />
            Back to home
          </Link>
          <Link href="/upcoming-events" className="btn btn-outline gap-2">
            <FiCompass />
            Explore events
          </Link>
        </div>
      </div>
    </section>
  );
}
