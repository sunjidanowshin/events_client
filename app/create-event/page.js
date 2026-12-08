import { FiPlusCircle } from "react-icons/fi";
import PrivatePlaceholder from "@/components/PrivatePlaceholder";
import PrivateRoute from "@/components/PrivateRoute";

export const metadata = {
  title: "Create Event",
};

export default function CreateEventPage() {
  return (
    <PrivateRoute path="/create-event">
      <PrivatePlaceholder
        icon={FiPlusCircle}
        title="Create Event"
        text="The form for adding a new community event will be built in the next step. Soon you will be able to add a title, date, location, image and description."
      />
    </PrivateRoute>
  );
}
