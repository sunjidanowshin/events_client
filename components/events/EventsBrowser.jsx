"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCalendar, FiSearch } from "react-icons/fi";
import EmptyState from "@/components/events/EmptyState";
import EventCard from "@/components/events/EventCard";
import EventGridSkeleton from "@/components/events/EventGridSkeleton";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { EVENT_TYPES } from "@/lib/events";

export default function EventsBrowser() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;

    const params = new URLSearchParams();
    if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());
    if (type) params.set("type", type);

    const query = params.toString();

    setLoading(true);
    setError("");

    apiRequest(`/events/upcoming${query ? `?${query}` : ""}`)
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
  }, [debouncedSearch, type]);

  const hasFilters = Boolean(search.trim() || type);

  return (
    <div>
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-base-300 bg-base-100 p-4 sm:flex-row sm:items-center">
        <label className="input flex w-full items-center gap-2">
          <FiSearch className="text-base-content/50" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search events by title"
            aria-label="Search events by title"
            className="grow bg-transparent"
          />
        </label>

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
          aria-label="Filter by event type"
          className="select w-full sm:w-52"
        >
          <option value="">All types</option>
          {EVENT_TYPES.map((eventType) => (
            <option key={eventType} value={eventType}>
              {eventType}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8">
        {loading ? (
          <EventGridSkeleton count={6} />
        ) : error ? (
          <EmptyState icon={FiCalendar} title="Could not load events" text={error} />
        ) : events.length === 0 ? (
          <EmptyState
            icon={FiCalendar}
            title={hasFilters ? "No events match your filters" : "No upcoming events yet"}
            text={
              hasFilters
                ? "Try a different title or event type, or clear the filters to see everything."
                : "Community events will appear here as soon as they are created. Be the first to host one."
            }
            actionLabel={hasFilters ? undefined : "Create an event"}
            actionHref={hasFilters ? undefined : "/create-event"}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
