import { FiPlusCircle } from "react-icons/fi";
import PrivatePlaceholder from "@/components/PrivatePlaceholder";

export const metadata = {
  title: "Create Event",
};

export default function CreateEventPage() {
  return (
    <PrivatePlaceholder
      icon={FiPlusCircle}
      title="Create Event"
      text="The form for adding a new community event will be built in the next step. Soon you will be able to add a title, date, location, image and description."
    />
  );
}
