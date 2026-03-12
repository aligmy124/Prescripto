import { toast } from "sonner";

export const DeleteBooking = async (id) => {
  try {
    const res = await fetch(`http://localhost:1337/api/appointments/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      toast.error("Delete failed");
      return false;
    }

    toast.success("Appointment cancelled");
    return true;
  } catch (error) {
    toast.error("Delete failed");
    console.error(error);
    return false;
  }
};