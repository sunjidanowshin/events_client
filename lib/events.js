export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Distribution",
  "Awareness",
  "Health Camp",
  "Other",
];

function isHttpUrl(value) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Returns an object of field errors. An empty object means the form is valid.
export function validateEventForm(values) {
  const errors = {};
  const title = (values.title || "").trim();
  const description = (values.description || "").trim();
  const thumbnail = (values.thumbnail || "").trim();
  const location = (values.location || "").trim();

  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length < 3) {
    errors.title = "Title must be at least 3 characters.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }

  if (!EVENT_TYPES.includes(values.eventType)) {
    errors.eventType = "Please choose an event type.";
  }

  if (!thumbnail) {
    errors.thumbnail = "Thumbnail URL is required.";
  } else if (!isHttpUrl(thumbnail)) {
    errors.thumbnail = "Enter a valid image URL starting with http.";
  }

  if (!location) {
    errors.location = "Location is required.";
  }

  if (!values.eventDate) {
    errors.eventDate = "Event date is required.";
  } else {
    const date = new Date(values.eventDate);
    if (Number.isNaN(date.getTime())) {
      errors.eventDate = "Enter a valid date and time.";
    } else if (date <= new Date()) {
      errors.eventDate = "Event date must be in the future.";
    }
  }

  return errors;
}

export function cleanEventValues(values) {
  return {
    title: (values.title || "").trim(),
    description: (values.description || "").trim(),
    eventType: values.eventType,
    thumbnail: (values.thumbnail || "").trim(),
    location: (values.location || "").trim(),
    eventDate: new Date(values.eventDate).toISOString(),
  };
}
