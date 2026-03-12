"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";

import { createBooking } from "./createBooking";
import { pastDay } from "./pastDay";

export default function BookAppointment({ doctor }) {
  const router = useRouter();

  const [date, setDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [closeDialog, setCloseDialog] = useState(true);

  const { user } = useKindeBrowserClient();

  // Generate time slots
  const timeSlot = useMemo(() => {
    const list = [];

    for (let i = 10; i <= 12; i++) {
      list.push({ time: `${i}:00 AM` }, { time: `${i}:30 AM` });
    }

    for (let i = 1; i <= 5; i++) {
      list.push({ time: `${i}:00 PM` }, { time: `${i}:30 PM` });
    }

    return list;
  }, []);

  const handleBooking = async () => {
    const payload = {
      data: {
        userName: `${user?.given_name} ${user?.family_name}`,
        email: user?.email,
        date: date.toISOString(),
        time: selectedTime,
        doctor: doctor.documentId,
      },
    };

    await createBooking(payload);
    setCloseDialog(false);
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="px-25 py-5">Book Appointment</Button>
        </DialogTrigger>

        {closeDialog && (
          <DialogContent>
            <DialogTitle>Book Appointment</DialogTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0">
              {/* Calendar */}
              <div>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-lg border"
                  disabled={pastDay}
                />
              </div>

              {/* Time Slots */}
              <div className="grid grid-cols-3 gap-3">
                {timeSlot.map((item, index) => (
                  <h2
                    key={index}
                    onClick={() => setSelectedTime(item.time)}
                    className={`border rounded-full cursor-pointer p-2 text-[#1F2937] 
                    hover:bg-[#5F6FFF] hover:text-white 
                    ${item.time === selectedTime && "bg-[#5F6FFF] text-white"}`}
                  >
                    {item.time}
                  </h2>
                ))}
              </div>
            </div>

            {user ? (
              <DialogHeader>
                <Button
                  className="w-full md:w-auto"
                  disabled={!date || !selectedTime}
                  onClick={handleBooking}
                >
                  Book Appointment
                </Button>
              </DialogHeader>
            ) : (
              <DialogHeader className="flex justify-center">
                <LoginLink
                  postLoginRedirectURL={window.location.pathname}
                  className="text-center bg-[#5F6FFF] text-white cursor-pointer rounded-full hover:bg-[#4A54E1] transition-colors duration-300 px-10 py-2"
                >
                  SignIn
                </LoginLink>
              </DialogHeader>
            )}
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
