import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Brand from "@/components/Brand";
import RegisterOrCreateLink from "@/components/RegisterOrCreateLink";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Upcoming Events" },
  { href: "/create-event", label: "Create Event" },
  { href: "/joined-events", label: "Joined Events" },
];

const socials = [
  { href: "https://x.com", label: "X", icon: FaXTwitter },
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebookF },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-content">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
              CommunityCare brings volunteers and local causes together. Find a cleanup, plant a
              tree, donate what you can, or start an event of your own.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="btn btn-circle btn-sm border-0 bg-white/10 text-white hover:bg-primary hover:text-primary-content"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 shrink-0 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMail className="mt-0.5 shrink-0 text-primary" />
                <a href="mailto:communitycare.bd@gmail.com" className="hover:text-primary">
                  communitycare.bd@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiPhone className="mt-0.5 shrink-0 text-primary" />
                <a href="tel:+8801712345678" className="hover:text-primary">
                  +880 1712-345678
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">
              Get Involved
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/70">
              Every helping hand counts. Join an upcoming event or create one for a cause close to
              your heart.
            </p>
            <RegisterOrCreateLink
              loggedOutLabel="Join the community"
              loggedInLabel="Create an event"
              className="btn btn-primary btn-sm mt-4"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} CommunityCare. All rights reserved.</p>
          <p>Made for stronger, kinder communities.</p>
        </div>
      </div>
    </footer>
  );
}
