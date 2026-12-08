import JoinedEvents from "@/components/events/JoinedEvents";
import PrivateRoute from "@/components/PrivateRoute";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Joined Events",
};

export default function JoinedEventsPage() {
  return (
    <PrivateRoute path="/joined-events">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Your calendar"
          title="Joined Events"
          text="Every event you joined, sorted by event date so the next one is always on top."
          level={1}
        />

        <div className="mt-10">
          <JoinedEvents />
        </div>
      </section>
    </PrivateRoute>
  );
}
