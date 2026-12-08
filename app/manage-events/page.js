import ManageEvents from "@/components/events/ManageEvents";
import PrivateRoute from "@/components/PrivateRoute";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Manage Events",
};

export default function ManageEventsPage() {
  return (
    <PrivateRoute path="/manage-events">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Your events"
          title="Manage Events"
          text="Update the details of events you created or remove one that is no longer needed."
          level={1}
        />

        <div className="mt-10">
          <ManageEvents />
        </div>
      </section>
    </PrivateRoute>
  );
}
