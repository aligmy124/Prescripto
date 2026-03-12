"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { DeleteBooking } from "./DeleteBooking";

export default function DeleteButton({ id }) {
  const router = useRouter();

  const handleDelete = async () => {
    const ok = await DeleteBooking(id);

    if (ok) {
      router.refresh(); // يعيد تحميل البيانات من السيرفر
    }
  };

  return (
    <Button
      onClick={handleDelete}
      className="w-full sm:w-auto px-6 py-3 bg-red-500 hover:bg-red-600"
    >
      Cancel appointment
    </Button>
  );
}