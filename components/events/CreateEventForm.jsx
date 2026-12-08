"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EventForm from "@/components/events/EventForm";
import { apiRequest } from "@/lib/api";

export default function CreateEventForm() {
  const router = useRouter();

  const handleCreate = async (values) => {
    try {
      const data = await apiRequest("/events", {
        method: "POST",
        body: values,
        auth: true,
      });
      toast.success(data.message || "Event created successfully");
      router.push("/events");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  return <EventForm submitLabel="Create Event" onSubmit={handleCreate} />;
}
