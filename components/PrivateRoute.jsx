import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// The proxy checks for a cookie quickly. This check validates the real session
// before a private page is rendered, so an old or fake cookie cannot get in.
export default async function PrivateRoute({ path, children }) {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });

  if (!session) {
    redirect(`/login?redirect=${encodeURIComponent(path)}`);
  }

  return children;
}
