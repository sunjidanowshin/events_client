import { FiUsers } from "react-icons/fi";
import PrivatePlaceholder from "@/components/PrivatePlaceholder";
import PrivateRoute from "@/components/PrivateRoute";

export const metadata = {
  title: "Joined Events",
};

export default function JoinedEventsPage() {
  return (
    <PrivateRoute path="/joined-events">
      <PrivatePlaceholder
        icon={FiUsers}
        title="Joined Events"
        text="Events you join will appear here, sorted by event date. Join your first event from the upcoming events page and it will show up here."
      />
    </PrivateRoute>
  );
}
