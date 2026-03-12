import DeleteButton from "@/Component/DeleteButton";
import { MYBooking } from "@/Component/MyBooking";
import { pastDay } from "@/Component/pastDay";
import { Button } from "@/components/ui/button";
import React, { useMemo } from "react";

export const metadata = {
  title: "My Appointments | Prescripto",
  description:
    "View and manage your booked doctor appointments. Check appointment details, cancel bookings, or schedule new visits with Prescripto.",
};
export default async function My_Booking({ params }) {
  const { email } = await params;
  const myBook = await MYBooking(email);
  const bookings = myBook.data || [];

  return (
    <div className="mt-32 md:mt-48 max-w-5xl mx-auto px-4 space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-700">
        My Appointments
      </h1>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">No bookings found.</p>
      ) : (
        bookings.map((item) => {
          const { doctor, date, time, userName } = item;

          return (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-center md:items-stretch gap-5"
            >
              {/* الصورة */}
              <div className="bg-[#EAEFFF] p-4 flex items-center justify-center rounded-lg w-full md:w-auto">
                <img
                  src={`http://localhost:1337${doctor?.image?.[0]?.url}`}
                  alt={doctor?.name}
                  className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full border"
                />
              </div>

              {/* الكارت */}
              <div className="flex-1 border border-[#EAEFFF] rounded-xl p-5 w-full">
                <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                  {doctor?.name}
                </h2>

                <p className="text-sm text-gray-500 mb-2">{doctor?.about}</p>

                <div className="text-sm text-gray-600 space-y-1">
                  <p>📍 {doctor?.address}</p>
                  <p>📞 0{doctor?.phone}</p>
                  <p>💼 {doctor?.year_of_experience} years experience</p>
                </div>

                <div className="mt-3 text-sm text-gray-700">
                  <p>
                    <strong>Date:</strong> {new Date(date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Time:</strong> {time}
                  </p>
                  <p>
                    <strong>Booked by:</strong> {userName}
                  </p>
                </div>

                {/* الأزرار */}
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <Button
                    disabled={pastDay(new Date(date))}
                    className="w-full sm:w-auto px-6 py-3 disabled:opacity-40"
                  >
                    Pay here
                  </Button>

                  {!pastDay(new Date(date)) && <DeleteButton id={item.documentId} />}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
