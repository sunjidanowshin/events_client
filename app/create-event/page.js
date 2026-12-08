import CreateEventForm from "@/components/events/CreateEventForm";
import PrivateRoute from "@/components/PrivateRoute";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Create Event",
};

export default function CreateEventPage() {
  return (
    <PrivateRoute path="/create-event">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Host an event"
          title="Create Event"
          text="Add the details below and invite the community to join your cause."
          level={1}
        />

        <div className="mt-10 rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
          <CreateEventForm />
        </div>
      </section>
    </PrivateRoute>
  );
}
