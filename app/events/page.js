import EventsBrowser from "@/components/events/EventsBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Upcoming Events",
};

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Get involved"
        title="Upcoming Events"
        text="Cleanup drives, plantation days, donation campaigns, health camps and more. Find a cause and join in."
        level={1}
      />

      <EventsBrowser />
    </section>
  );
}
