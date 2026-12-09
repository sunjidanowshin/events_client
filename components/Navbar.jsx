"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiChevronDown,
  FiLogOut,
  FiMenu,
  FiPlusCircle,
  FiSettings,
  FiUser,
  FiUsers,
  FiX,
} from "react-icons/fi";
import Brand from "@/components/Brand";
import ThemeToggle from "@/components/ThemeToggle";
import { getErrorMessage } from "@/lib/api";
import { signOut, useSession } from "@/lib/auth-client";

const privateLinks = [
  { href: "/profile", label: "Profile", icon: FiUser },
  { href: "/create-event", label: "Create Event", icon: FiPlusCircle },
  { href: "/manage-events", label: "Manage Events", icon: FiSettings },
  { href: "/joined-events", label: "Joined Events", icon: FiUsers },
];

function linkClass(pathname, href) {
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return active
    ? "rounded-md px-3 py-2 text-sm font-semibold text-primary"
    : "rounded-md px-3 py-2 text-sm font-medium text-white/80 transition hover:text-primary";
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const user = session?.user;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    setAvatarFailed(false);
  }, [user?.image]);

  const handleLogout = async () => {
    setLoggingOut(true);
    const { error } = await signOut();
    setLoggingOut(false);
    setMobileOpen(false);

    if (error) {
      toast.error(getErrorMessage(error, "Could not log you out. Please try again."));
      return;
    }

    toast.success("You have been logged out.");
    router.push("/");
    router.refresh();
  };

  const avatar = user ? (
    <span className="flex h-9 w-9 overflow-hidden rounded-full bg-primary text-primary-content ring-2 ring-primary/60">
      {user.image && !avatarFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={user.image}
          alt={user.name || "Profile picture"}
          onError={() => setAvatarFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-sm font-bold">
          {(user.name || "U").charAt(0).toUpperCase()}
        </span>
      )}
    </span>
  ) : null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-secondary/95 text-secondary-content shadow-md backdrop-blur">
      <div className="navbar mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center">
          <Brand />
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/events"
            aria-current={pathname === "/events" ? "page" : undefined}
            className={linkClass(pathname, "/events")}
          >
            Upcoming Events
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isPending ? (
            <span className="hidden h-9 w-9 items-center justify-center md:flex">
              <span className="loading loading-spinner loading-sm text-primary" />
            </span>
          ) : user ? (
            <div className="hidden items-center gap-2 md:flex">
              <div className="dropdown dropdown-end">
                <button
                  type="button"
                  tabIndex={0}
                  className="tooltip tooltip-bottom btn btn-ghost h-11 min-h-0 gap-1 rounded-full px-1 hover:bg-white/10"
                  data-tip={user.name || "Profile"}
                  aria-label={`Open profile menu for ${user.name || "user"}`}
                >
                  {avatar}
                  <FiChevronDown className="text-sm text-white/70" />
                </button>
                <div
                  tabIndex={0}
                  className="dropdown-content z-[60] mt-3 w-60 rounded-box border border-base-300 bg-base-100 p-3 text-base-content shadow-xl"
                >
                  <div className="border-b border-base-300 px-2 pb-3">
                    <p className="truncate font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-base-content/60">{user.email}</p>
                  </div>
                  <ul className="menu mt-2 w-full p-0">
                    {privateLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="flex items-center gap-2 rounded-lg text-sm hover:bg-base-200 hover:text-secondary"
                          >
                            <Icon className="text-primary" />
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="btn btn-ghost btn-sm gap-2 text-white/80 hover:bg-white/10 hover:text-primary"
              >
                {loggingOut ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  <FiLogOut />
                )}
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm hidden md:inline-flex">
              Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="btn btn-circle btn-ghost text-secondary-content hover:bg-white/10 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-secondary px-4 pb-5 pt-3 md:hidden">
          {user ? (
            <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-3">
              {avatar}
              <div className="min-w-0">
                <p className="truncate font-semibold">{user.name}</p>
                <p className="truncate text-xs text-white/60">{user.email}</p>
              </div>
            </div>
          ) : null}

          <ul className="menu w-full gap-1 p-0 text-secondary-content">
            <li>
              <Link
                href="/events"
                onClick={() => setMobileOpen(false)}
                className={
                  pathname === "/events"
                    ? "font-semibold text-primary"
                    : "text-white/85 hover:text-primary"
                }
              >
                <FiCalendar />
                Upcoming Events
              </Link>
            </li>

            {user ? (
              <>
                {privateLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-white/85 hover:text-primary"
                      >
                        <Icon />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="text-white/85 hover:text-primary"
                  >
                    {loggingOut ? (
                      <span className="loading loading-spinner loading-xs" />
                    ) : (
                      <FiLogOut />
                    )}
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-primary mt-2 justify-center text-primary-content"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
