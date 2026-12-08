import { FiCalendar } from "react-icons/fi";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Upcoming Events",
};

export default function UpcomingEventsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Get involved"
        title="Upcoming Events"
        text="Cleanup drives, plantation days, donation campaigns and clothes distributions will be listed here."
        level={1}
      />

      <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <FiCalendar className="text-3xl" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-base-content">No events listed yet</h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-base-content/65">
          Event cards are coming in the next step. Once events are added, you will be able to view
          the details and join with one click.
        </p>
      </div>
    </section>
  );
}
