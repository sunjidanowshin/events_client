"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  FiArrowLeft,
  FiCalendar,
  FiMapPin,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import EventImage from "@/components/events/EventImage";
import EventTypeBadge from "@/components/events/EventTypeBadge";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { formatEventDate, isPastEvent } from "@/lib/format";

function DetailsSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]" aria-hidden="true">
      <div>
        <div className="skeleton aspect-[16/10] w-full rounded-2xl" />
        <div className="skeleton mt-6 h-6 w-2/3" />
        <div className="skeleton mt-4 h-4 w-full" />
        <div className="skeleton mt-2 h-4 w-full" />
        <div className="skeleton mt-2 h-4 w-1/2" />
      </div>
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
        <div className="skeleton h-6 w-24" />
        <div className="skeleton mt-5 h-4 w-40" />
        <div className="skeleton mt-3 h-4 w-40" />
        <div className="skeleton mt-3 h-4 w-40" />
        <div className="skeleton mt-8 h-10 w-full" />
      </div>
    </div>
  );
}

export default function EventDetails({ id }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);
  const [checkingJoined, setCheckingJoined] = useState(false);
  const signedIn = Boolean(session?.user);

  useEffect(() => {
    let active = true;

    apiRequest(`/events/${id}`)
      .then((data) => {
        if (active) setEvent(data);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!signedIn) {
      setJoined(false);
      setCheckingJoined(false);
      return;
    }

    let active = true;
    setCheckingJoined(true);

    apiRequest("/joined-events", { auth: true })
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        setJoined(list.some((entry) => entry && String(entry.eventId) === String(id)));
      })
      .catch(() => {
        if (active) setJoined(false);
      })
      .finally(() => {
        if (active) setCheckingJoined(false);
      });

    return () => {
      active = false;
    };
  }, [id, signedIn]);

  const handleJoin = async () => {
    if (joining || joined) return;

    if (!session?.user) {
      router.push(`/login?redirect=${encodeURIComponent(`/events/${id}`)}`);
      return;
    }

    setJoining(true);
    try {
      const data = await apiRequest(`/events/${id}/join`, { method: "POST", auth: true });
      setJoined(true);
      toast.success(
        typeof data?.message === "string" ? data.message : "Joined event successfully"
      );
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <DetailsSkeleton />
      </section>
    );
  }

  if (error || !event) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <FiCalendar className="text-3xl" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-base-content">
          Event not found
        </h1>
        <p className="mt-2 text-sm text-base-content/65">
          {error || "This event may have been removed."}
        </p>
        <Link href="/events" className="btn btn-primary mt-6">
          Back to events
        </Link>
      </section>
    );
  }

  const past = isPastEvent(event.eventDate);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/events"
        className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/65 transition hover:text-primary"
      >
        <FiArrowLeft />
        Back to upcoming events
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <EventImage
            src={event.thumbnail}
            alt={event.title}
            className="aspect-[16/10] w-full rounded-2xl border border-base-300"
          />

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <EventTypeBadge type={event.eventType} />
            {past ? (
              <span className="rounded-full bg-base-300 px-2.5 py-1 text-xs font-semibold text-base-content/60">
                Event ended
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
            {event.title}
          </h1>

          <p className="mt-5 whitespace-pre-line text-base leading-8 text-base-content/70">
            {event.description}
          </p>
        </div>

        <aside className="h-fit rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-base-content">Event details</h2>

          <ul className="mt-5 space-y-4 text-sm text-base-content/70">
            <li className="flex items-start gap-3">
              <FiCalendar className="mt-0.5 shrink-0 text-lg text-primary" />
              <span>{formatEventDate(event.eventDate)}</span>
            </li>
            <li className="flex items-start gap-3">
              <FiMapPin className="mt-0.5 shrink-0 text-lg text-primary" />
              <span>{event.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <FiUser className="mt-0.5 shrink-0 text-lg text-primary" />
              <span>Hosted by {event.creatorName || "a community member"}</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={handleJoin}
            disabled={past || joining || checkingJoined || isPending || joined}
            className="btn btn-primary mt-7 w-full gap-2"
          >
            {joining || checkingJoined ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <FiUsers />
            )}
            {past
              ? "Event ended"
              : joined
                ? "Joined"
                : checkingJoined
                  ? "Checking..."
                  : joining
                    ? "Joining..."
                    : isPending
                      ? "Checking account..."
                      : "Join Event"}
          </button>

          {!session?.user && !isPending && !past ? (
            <p className="mt-3 text-center text-xs text-base-content/55">
              You will be asked to login before joining.
            </p>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
