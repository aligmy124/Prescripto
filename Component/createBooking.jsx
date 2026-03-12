import { toast } from "sonner";

export const createBooking = async (data) => {
  try {
    const res = await fetch("http://localhost:1337/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      toast.error("Booking Failed");
      return;
    }

    toast.success("Booking successfully");
    return await res.json();
  } catch (error) {
    toast.error("Booking Failed");
    console.error(error);
  }
};
