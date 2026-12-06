import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-base-200 px-4 py-20">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-6xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-bold text-base-content">Page not found</h1>
        <p className="mt-3 text-base-content/70">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
