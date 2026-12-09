const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

const fallbackMessage = "Something went wrong. Please try again.";

export class ApiError extends Error {
  constructor(message, status) {
    super(typeof message === "string" && message.trim() ? message : fallbackMessage);
    this.name = "ApiError";
    this.status = status;
  }
}

// Catches can receive an Error, a string, or an unexpected object. Always
// return a string so nothing odd is rendered in the UI.
export function getErrorMessage(error, fallback = fallbackMessage) {
  if (typeof error === "string" && error.trim()) return error;
  if (error && typeof error.message === "string" && error.message.trim()) {
    return error.message;
  }
  return fallback;
}

function messageFrom(data, fallback) {
  if (typeof data?.message === "string" && data.message.trim()) {
    return data.message;
  }
  return fallback;
}

function redirectToLogin() {
  if (typeof window === "undefined") return;

  const target = `${window.location.pathname}${window.location.search}`;
  window.location.href = `/login?redirect=${encodeURIComponent(target)}`;
}

async function getToken() {
  const response = await fetch("/api/token", { cache: "no-store" });

  if (response.status === 401) {
    redirectToLogin();
    throw new ApiError("Please login to continue", 401);
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new ApiError(messageFrom(data, "Could not verify your session"), response.status);
  }

  const data = await response.json();
  return data.token;
}

// Small wrapper for the Express API. Public calls skip the token, private
// calls send an Authorization header and redirect to login on a 401.
export async function apiRequest(path, { method = "GET", body, auth = false } = {}) {
  if (!API_URL) {
    throw new ApiError("API URL is not configured", 500);
  }

  const headers = {};
  let payload;

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  if (auth) {
    const token = await getToken();
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: payload,
      cache: "no-store",
    });
  } catch {
    throw new ApiError("Could not reach the server. Please try again.", 0);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && auth) {
      redirectToLogin();
    }
    throw new ApiError(messageFrom(data, fallbackMessage), response.status);
  }

  return data;
}
