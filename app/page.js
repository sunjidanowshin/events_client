import Link from "next/link";
import {
  FiArrowRight,
  FiBookmark,
  FiCalendar,
  FiMoon,
  FiPlusCircle,
  FiSettings,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import NewsletterForm from "@/components/NewsletterForm";
import SectionHeading from "@/components/SectionHeading";

const features = [
  {
    title: "Create events",
    text: "Start a cleanup, plantation, donation or winter clothes drive in a few simple steps.",
    icon: FiPlusCircle,
  },
  {
    title: "Join events",
    text: "Find a cause near you, open the event details and join with one click.",
    icon: FiUsers,
  },
  {
    title: "Track joined events",
    text: "Keep every event you joined in one place, sorted by the event date.",
    icon: FiBookmark,
  },
  {
    title: "Manage your events",
    text: "Update the details of events you created or remove one that is no longer needed.",
    icon: FiSettings,
  },
  {
    title: "Dark mode",
    text: "Switch between a bright and a dark theme at any time, and your choice is remembered.",
    icon: FiMoon,
  },
  {
    title: "Secure login",
    text: "Sign in with email and password or continue with Google through BetterAuth.",
    icon: FiShield,
  },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80",
    alt: "A volunteer getting ready at a community event",
  },
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    alt: "Volunteers packing donation boxes together",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    alt: "Hands planting a small tree in the soil",
  },
  {
    src: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
    alt: "Colourful recycling bins for a cleaner neighbourhood",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    alt: "Children smiling together at a community programme",
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
    alt: "A community art project with painted hands",
  },
  {
    src: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
    alt: "Children taking part in a local support programme",
  },
  {
    src: "https://images.unsplash.com/photo-1497375638960-ca368c7231e4?auto=format&fit=crop&w=800&q=80",
    alt: "Students sitting together in a classroom",
  },
];

const eventTypes = ["Cleanup", "Plantation", "Donation", "Winter clothes"];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary text-secondary-content">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Community service made simple
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Small actions.
              <span className="mt-1 block text-primary">Stronger communities.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Find local cleanup drives, tree plantation days, donation campaigns and winter
              clothes distributions. Join a cause or start an event of your own.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/upcoming-events" className="btn btn-primary btn-lg gap-2">
                Explore Events
                <FiArrowRight />
              </Link>
              <Link
                href="/register"
                className="btn btn-outline btn-lg border-white/40 text-white hover:border-white hover:bg-white hover:text-secondary"
              >
                Join Now
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {eventTypes.map((type) => (
                <span
                  key={type}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] bg-primary/25 blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1526976668912-1a811878dd37?auto=format&fit=crop&w=1200&q=80"
              alt="Volunteers sitting together at an outdoor community event"
              className="relative aspect-[4/3] w-full rounded-3xl border border-white/15 object-cover shadow-2xl"
            />
            <div className="absolute -bottom-5 left-5 hidden rounded-2xl bg-base-100 px-4 py-3 text-base-content shadow-xl sm:block">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Be the change</p>
              <p className="mt-1 text-sm font-semibold">Join a local cause today</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-base-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why CommunityCare"
            title="Everything you need to do good"
            text="A simple place to find local service events, join them and keep track of the causes you care about."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group h-full rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-content">
                    <Icon className="text-xl" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-base-content">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-base-content/65">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="recent-events" className="bg-base-200 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fresh from the community"
            title="Recent Upcoming Events"
            text="The latest events added by community members will appear here."
          />

          <div className="mt-12 flex min-h-[260px] flex-col items-center justify-center rounded-3xl border border-dashed border-base-300 bg-base-100 px-6 py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
              <FiCalendar className="text-3xl" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-base-content">Event cards coming next</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-base-content/65">
              This space is ready for the six most recent upcoming events. They will be loaded from
              the database in the next step.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-base-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Moments that matter"
            title="Community service in action"
            text="A few moments from cleanups, plantation drives, donation programmes and community gatherings."
          />

          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {gallery.map((photo) => (
              <div
                key={photo.src}
                className="aspect-square overflow-hidden rounded-2xl bg-base-300"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-secondary py-16 text-secondary-content sm:py-20">
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Stay in the loop
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Good news, straight to your inbox
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
              Be the first to hear about new events, donation drives and volunteer meetups in your
              area. Subscribe and we will keep you posted.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
