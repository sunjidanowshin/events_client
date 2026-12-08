export default function EventTypeBadge({ type }) {
  return (
    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
      {type || "Event"}
    </span>
  );
}
