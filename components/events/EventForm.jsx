"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { cleanEventValues, EVENT_TYPES, validateEventForm } from "@/lib/events";
import { minDateTimeLocal, toDateTimeLocal } from "@/lib/format";

function Field({ label, name, error, hint, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-base-content">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-xs font-medium text-error">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-base-content/60">{hint}</p>
      ) : null}
    </div>
  );
}

const emptyValues = {
  title: "",
  description: "",
  eventType: "",
  thumbnail: "",
  location: "",
  eventDate: "",
};

export default function EventForm({
  initialValues,
  submitLabel = "Save Event",
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(() => ({
    ...emptyValues,
    ...(initialValues || {}),
    eventDate: initialValues?.eventDate ? toDateTimeLocal(initialValues.eventDate) : "",
  }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(minDateTimeLocal());
  }, []);

  const updateValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateEventForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(cleanEventValues(values));
    } catch {
      // The parent shows the server message in a toast.
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (name) => `input w-full ${errors[name] ? "input-error" : ""}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field label="Title" name="title" error={errors.title}>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={(event) => updateValue("title", event.target.value)}
          placeholder="Winter clothes distribution in Mirpur"
          className={inputClass("title")}
          disabled={submitting}
        />
      </Field>

      <Field
        label="Description"
        name="description"
        error={errors.description}
        hint="Describe what volunteers will do and who the event helps."
      >
        <textarea
          id="description"
          name="description"
          rows={5}
          value={values.description}
          onChange={(event) => updateValue("description", event.target.value)}
          placeholder="We will collect warm clothes and distribute them to families in need."
          className={`textarea w-full ${errors.description ? "textarea-error" : ""}`}
          disabled={submitting}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Event type" name="eventType" error={errors.eventType}>
          <select
            id="eventType"
            name="eventType"
            value={values.eventType}
            onChange={(event) => updateValue("eventType", event.target.value)}
            className={`select w-full ${errors.eventType ? "select-error" : ""}`}
            disabled={submitting}
          >
            <option value="">Choose a type</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Event date" name="eventDate" error={errors.eventDate}>
          <input
            id="eventDate"
            name="eventDate"
            type="datetime-local"
            value={values.eventDate}
            min={minDate}
            onChange={(event) => updateValue("eventDate", event.target.value)}
            className={inputClass("eventDate")}
            disabled={submitting}
          />
        </Field>
      </div>

      <Field
        label="Thumbnail URL"
        name="thumbnail"
        error={errors.thumbnail}
        hint="Paste a direct image link, for example from Unsplash."
      >
        <input
          id="thumbnail"
          name="thumbnail"
          type="url"
          value={values.thumbnail}
          onChange={(event) => updateValue("thumbnail", event.target.value)}
          placeholder="https://images.unsplash.com/photo-..."
          className={inputClass("thumbnail")}
          disabled={submitting}
        />
      </Field>

      <Field label="Location" name="location" error={errors.location}>
        <input
          id="location"
          name="location"
          type="text"
          value={values.location}
          onChange={(event) => updateValue("location", event.target.value)}
          placeholder="Mirpur 10, Dhaka"
          className={inputClass("location")}
          disabled={submitting}
        />
      </Field>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="btn btn-ghost"
          >
            Cancel
          </button>
        ) : null}
        <button type="submit" disabled={submitting} className="btn btn-primary">
          {submitting ? <span className="loading loading-spinner loading-sm" /> : null}
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
