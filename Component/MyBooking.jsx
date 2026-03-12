// import { toast } from "sonner";

export const MYBooking = async (email) => {
  try {
    const res = await fetch(`http://localhost:1337/api/appointments?filters[email][$eq]=${email}&populate[doctor][populate]=image`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    return await res.json();
  } catch (error) {
    console.error(error);
  }
};
