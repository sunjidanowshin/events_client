import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Shared server-side session lookup. If the session service is unavailable we
// treat the visitor as logged out instead of crashing the page.
export async function getServerSession() {
  try {
    return await auth.api.getSession({ headers: await headers() });
  } catch {
    return null;
  }
}
