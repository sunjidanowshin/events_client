import Link from "next/link";

export default function EmptyState({ icon: Icon, title, text, actionLabel, actionHref }) {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-base-300 bg-base-100 px-6 py-14 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
        {Icon ? <Icon className="text-3xl" /> : null}
      </span>
      <h3 className="mt-5 text-xl font-bold text-base-content">{title}</h3>
      {text ? (
        <p className="mt-2 max-w-md text-sm leading-6 text-base-content/65">{text}</p>
      ) : null}
      {actionLabel && actionHref ? (
        <Link href={actionHref} className="btn btn-primary btn-sm mt-6">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
