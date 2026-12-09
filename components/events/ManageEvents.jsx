"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCalendar, FiEdit2, FiPlusCircle, FiTrash2 } from "react-icons/fi";
import EmptyState from "@/components/events/EmptyState";
import EventForm from "@/components/events/EventForm";
import EventImage from "@/components/events/EventImage";
import EventTypeBadge from "@/components/events/EventTypeBadge";
import Modal from "@/components/events/Modal";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { formatEventDate } from "@/lib/format";

function ManageSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-4"
        >
          <div className="skeleton h-14 w-20 rounded-lg" />
          <div className="flex-1">
            <div className="skeleton h-4 w-1/2" />
            <div className="skeleton mt-2 h-3 w-1/3" />
          </div>
          <div className="skeleton hidden h-8 w-24 rounded-lg sm:block" />
        </div>
      ))}
    </div>
  );
}

export default function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/my-events", { auth: true });
      setEvents(Array.isArray(data) ? data.filter((event) => event && event._id) : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      toast.error(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleUpdate = async (values) => {
    try {
      const data = await apiRequest(`/events/${editing._id}`, {
        method: "PUT",
        body: values,
        auth: true,
      });
      toast.success(
        typeof data?.message === "string" ? data.message : "Event updated successfully"
      );
      setEditing(null);
      await loadEvents();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
      throw requestError;
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;

    setRemoving(true);
    try {
      const data = await apiRequest(`/events/${deleting._id}`, {
        method: "DELETE",
        auth: true,
      });
      toast.success(
        typeof data?.message === "string" ? data.message : "Event deleted successfully"
      );
      setDeleting(null);
      await loadEvents();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setRemoving(false);
    }
  };

  if (loading) {
    return <ManageSkeleton />;
  }

  if (error) {
    return (
      <EmptyState
        icon={FiCalendar}
        title="Could not load your events"
        text={error}
        actionLabel="Try again"
        actionHref="/manage-events"
      />
    );
  }

  if (events.length === 0) {
    return (
      <EmptyState
        icon={FiPlusCircle}
        title="You have not created any events yet"
        text="Create your first community event and it will show up here with update and delete options."
        actionLabel="Create an event"
        actionHref="/create-event"
      />
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-base-300 bg-base-100 md:block">
        <table className="table">
          <thead>
            <tr className="border-base-300 text-xs uppercase tracking-wide text-base-content/55">
              <th>Event</th>
              <th>Type</th>
              <th>Date</th>
              <th>Location</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id} className="border-base-300">
                <td>
                  <div className="flex items-center gap-3">
                    <EventImage
                      src={event.thumbnail}
                      alt={event.title}
                      className="h-14 w-20 shrink-0 rounded-lg"
                    />
                    <span className="line-clamp-2 max-w-[18rem] font-semibold text-base-content">
                      {event.title}
                    </span>
                  </div>
                </td>
                <td>
                  <EventTypeBadge type={event.eventType} />
                </td>
                <td className="text-sm text-base-content/70">
                  {formatEventDate(event.eventDate)}
                </td>
                <td className="text-sm text-base-content/70">
                  <span className="line-clamp-2 max-w-[12rem]">{event.location}</span>
                </td>
                <td>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditing(event)}
                      className="btn btn-outline btn-sm gap-1"
                    >
                      <FiEdit2 />
                      Update
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleting(event)}
                      className="btn btn-error btn-sm gap-1"
                    >
                      <FiTrash2 />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {events.map((event) => (
          <article
            key={event._id}
            className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 p-4"
          >
            <div className="flex gap-3">
              <EventImage
                src={event.thumbnail}
                alt={event.title}
                className="h-20 w-28 shrink-0 rounded-lg"
              />
              <div className="min-w-0">
                <EventTypeBadge type={event.eventType} />
                <h3 className="mt-2 line-clamp-2 font-bold text-base-content">
                  {event.title}
                </h3>
              </div>
            </div>

            <div className="mt-3 space-y-1 text-sm text-base-content/65">
              <p>{formatEventDate(event.eventDate)}</p>
              <p className="line-clamp-1">{event.location}</p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setEditing(event)}
                className="btn btn-outline btn-sm flex-1 gap-1"
              >
                <FiEdit2 />
                Update
              </button>
              <button
                type="button"
                onClick={() => setDeleting(event)}
                className="btn btn-error btn-sm flex-1 gap-1"
              >
                <FiTrash2 />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(editing)}
        title="Update event"
        onClose={() => setEditing(null)}
      >
        {editing ? (
          <EventForm
            key={editing._id}
            initialValues={editing}
            submitLabel="Save changes"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        ) : null}
      </Modal>

      <Modal open={Boolean(deleting)} title="Delete event" onClose={() => setDeleting(null)}>
        <p className="text-sm leading-6 text-base-content/70">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-base-content">{deleting?.title}</span>? This will
          also remove it from everyone who joined.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => setDeleting(null)}
            disabled={removing}
            className="btn btn-ghost"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={removing}
            className="btn btn-error"
          >
            {removing ? <span className="loading loading-spinner loading-sm" /> : null}
            {removing ? "Deleting..." : "Delete event"}
          </button>
        </div>
      </Modal>
    </>
  );
}
