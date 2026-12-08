function SkeletonCard() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100">
      <div className="skeleton aspect-[16/10] w-full rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <div className="skeleton h-5 w-20 rounded-full" />
        <div className="skeleton mt-4 h-5 w-full" />
        <div className="skeleton mt-2 h-5 w-2/3" />
        <div className="skeleton mt-4 h-4 w-3/4" />
        <div className="skeleton mt-2 h-4 w-1/2" />
        <div className="skeleton mt-auto h-8 w-full rounded-lg" />
      </div>
    </div>
  );
}

export default function EventGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}
