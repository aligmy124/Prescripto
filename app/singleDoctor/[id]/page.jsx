import { BadgeCheckIcon, ShieldAlertIcon } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
const BookAppointment = dynamic(
  () => import("@/Component/BookAppointment"),
  {
    loading: () => (
      <div className="w-full h-40 animate-pulse bg-gray-200 rounded-lg flex items-center justify-center">
        Loading...
      </div>
    ),
  }
)
const getDoc = async (documentId) => {
  const res = await fetch(
    `http://localhost:1337/api/doctors/${documentId}?populate=*`,
    {
      cache: "force-cache",
    },
  );
  if (!res.ok) throw new Error("Failed to fetch doctors");
  return res.json();
};

export async function generateMetadata({params}){
  const { id } = await params;
  const doctorRes = await getDoc(id);
  const doctor = doctorRes.data;
 return {
    title: doctor?.name || "Doctor Profile",
    description: doctor?.about || "Doctor details and appointments",
  };
  
}

export default async function singleDoctor({ params }) {
  const { id } = await params;
  const doctorRes = await getDoc(id);
  const doctor = doctorRes.data;
  console.log(doctorRes);
  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-4">
      <div className="col-span-1 mt-15 flex justify-center">
        <div className="bg-[#5F6FFF] p-8 rounded-xl flex items-center justify-center">
          <img
            src={`http://localhost:1337${doctor?.image[0]?.url}`}
            alt={doctor?.name}
            className="w-52 h-52 object-cover rounded-full border-4 border-white"
          />
        </div>
      </div>
      <div className="col-span-3 mt-15 border border-[#A1A1A1] rounder-sm p-5">
        <div className="flex items-center gap-2">
        <h1 className="heading mb-3">
          {doctor.name}
        </h1>
        <BadgeCheckIcon size={20} className="bg-[#0016E1] text-white rounded-full"/>
        </div>
        <div className="flex gap-2 font-normal mb-3 items-center">
          <p className="text-xl text-[#4B5563]">MBBS - {doctor?.category?.name}</p>
          <p className="border px-3 py-1 rounded-full text-sm text-[#4B5563]">
            {doctor?.year_of_experience} Years
          </p>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="subheading font-medium ">about </h2>
          <ShieldAlertIcon size={12}/>
        </div>
        <p className="subheading">{doctor.about}</p>
      </div>
      
    </div>
    <div className="flex justify-center items-center mt-10">
    <BookAppointment doctor={doctor}/>
    </div>
    </>
  );
}
