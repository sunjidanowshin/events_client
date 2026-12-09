import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// The proxy checks for a cookie quickly. This check validates the real session
// before a private page is rendered, so an old or fake cookie cannot get in.
// If the session service itself fails we still render the page: the client
// fetches with a Bearer token and sends the user to login on a real 401.
export default async function PrivateRoute({ path, children }) {
  let session = null;

  try {
    const requestHeaders = await headers();
    session = await auth.api.getSession({ headers: requestHeaders });
  } catch {
    session = null;
    return children;
  }

  if (!session) {
    redirect(`/login?redirect=${encodeURIComponent(path)}`);
  }

  return children;
}
