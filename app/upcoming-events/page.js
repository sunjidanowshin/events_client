import { redirect } from "next/navigation";

// The public event list now lives at /events. Keep the old link working.
export default function UpcomingEventsPage() {
  redirect("/events");
}
