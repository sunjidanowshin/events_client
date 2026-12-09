"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";

// Register is only for visitors without an account. Logged-in users get the
// create event action instead.
export default function RegisterOrCreateLink({
  loggedOutLabel = "Join Now",
  loggedInLabel = "Create Event",
  loggedOutHref = "/register",
  loggedInHref = "/create-event",
  className = "",
}) {
  const { data: session } = useSession();
  const loggedIn = Boolean(session?.user);

  return (
    <Link href={loggedIn ? loggedInHref : loggedOutHref} className={className}>
      {loggedIn ? loggedInLabel : loggedOutLabel}
    </Link>
  );
}
