import Link from "next/link";

export default function PrivatePlaceholder({ icon: Icon, title, text }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-3xl border border-base-300 bg-base-100 p-8 shadow-sm sm:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Icon className="text-2xl" />
        </span>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Private area
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-base-content/65">{text}</p>
        <Link href="/upcoming-events" className="btn btn-primary mt-7">
          Browse events
        </Link>
      </div>
    </section>
  );
}
