import Link from "next/link";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import EventImage from "@/components/events/EventImage";
import EventTypeBadge from "@/components/events/EventTypeBadge";
import { formatEventDate } from "@/lib/format";

export default function EventCard({ event }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      <EventImage src={event.thumbnail} alt={event.title} className="aspect-[16/10] w-full" />

      <div className="flex flex-1 flex-col p-5">
        <div>
          <EventTypeBadge type={event.eventType} />
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-14 text-lg font-bold leading-7 text-base-content">
          {event.title}
        </h3>

        <div className="mt-2 space-y-2 text-sm text-base-content/65">
          <p className="flex items-start gap-2">
            <FiMapPin className="mt-0.5 shrink-0 text-primary" />
            <span className="line-clamp-2">{event.location}</span>
          </p>
          <p className="flex items-start gap-2">
            <FiCalendar className="mt-0.5 shrink-0 text-primary" />
            <span>{formatEventDate(event.eventDate)}</span>
          </p>
        </div>

        <div className="mt-auto pt-5">
          <Link href={`/events/${event._id}`} className="btn btn-primary btn-sm w-full">
            View Event
          </Link>
        </div>
      </div>
    </article>
  );
}
