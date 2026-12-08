"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCalendar } from "react-icons/fi";
import EmptyState from "@/components/events/EmptyState";
import EventCard from "@/components/events/EventCard";
import EventGridSkeleton from "@/components/events/EventGridSkeleton";
import { apiRequest } from "@/lib/api";

export default function JoinedEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    apiRequest("/joined-events", { auth: true })
      .then((data) => {
        if (!active) return;

        const list = Array.isArray(data) ? [...data] : [];
        list.sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate));
        setEvents(list);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
          toast.error(requestError.message);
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
    return <EmptyState icon={FiCalendar} title="Could not load joined events" text={error} />;
  }

  if (events.length === 0) {
    return (
      <EmptyState
        icon={FiCalendar}
        title="You have not joined any events yet"
        text="Browse upcoming events and join a cause close to your heart. Your joined events will be listed here by date."
        actionLabel="Browse events"
        actionHref="/events"
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event._id} event={{ ...event, _id: event.eventId }} />
      ))}
    </div>
  );
}
