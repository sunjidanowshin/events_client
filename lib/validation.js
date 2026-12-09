export const passwordMessage =
  "Password must be at least 6 characters and include one uppercase and one lowercase letter.";

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export function isValidPassword(value) {
  return /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(String(value));
}

export function isValidImageUrl(value) {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Profile photos must be served over a secure connection.
export function isValidHttpsImageUrl(value) {
  const trimmed = String(value).trim();
  if (!trimmed) return true;

  try {
    return new URL(trimmed).protocol === "https:";
  } catch {
    return false;
  }
}

// Only allow paths inside this site so the redirect cannot send users elsewhere.
export function safeRedirect(value) {
  if (typeof value !== "string") return "/";
  if (!value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}
