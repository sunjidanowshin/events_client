import { FiSettings } from "react-icons/fi";
import PrivatePlaceholder from "@/components/PrivatePlaceholder";
import PrivateRoute from "@/components/PrivateRoute";

export const metadata = {
  title: "Manage Events",
};

export default function ManageEventsPage() {
  return (
    <PrivateRoute path="/manage-events">
      <PrivatePlaceholder
        icon={FiSettings}
        title="Manage Events"
        text="Events you create will be listed here with edit and delete options. The management tools will be added after the event forms are ready."
      />
    </PrivateRoute>
  );
}
