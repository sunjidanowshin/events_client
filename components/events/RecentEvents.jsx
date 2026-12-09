"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCalendar } from "react-icons/fi";
import EmptyState from "@/components/events/EmptyState";
import EventCard from "@/components/events/EventCard";
import EventGridSkeleton from "@/components/events/EventGridSkeleton";
import { apiRequest, getErrorMessage } from "@/lib/api";

export default function RecentEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    apiRequest("/events/upcoming?limit=6")
      .then((data) => {
        if (active) {
          setEvents(Array.isArray(data) ? data.filter((event) => event && event._id) : []);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(getErrorMessage(requestError));
          toast.error(getErrorMessage(requestError));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <EventGridSkeleton count={6} />;
  }

  if (error) {
    return (
      <EmptyState
        icon={FiCalendar}
        title="Could not load events"
        text={error}
      />
    );
  }

  if (events.length === 0) {
    return (
      <EmptyState
        icon={FiCalendar}
        title="No upcoming events yet"
        text="Community events will appear here as soon as they are created. Be the first to host one."
        actionLabel="Create an event"
        actionHref="/create-event"
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}
