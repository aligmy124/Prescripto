import useGetData from '@/Component/useGetData'
import Link from 'next/link';
import React from 'react'

export const metadata={
    title:"All Doctors"
}

export default async function AllDoctors() {
  const doctorsRes=await useGetData();
  const doctors=doctorsRes.data
  return(
<div className="flex justify-center">
  <div className="grid 
  grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  xl:grid-cols-4 
  gap-6 w-full">

    {doctors.map((item) => (
      <Link
        href={`/singleDoctor/${item.documentId}`}
        key={item.id}
        className="flex flex-col items-center text-center p-4 border rounded-xl hover:shadow-lg transition"
      >
        
        <div className="bg-linear-to-b from-[#AFC1DC] to-[#E2E5ED] p-6 rounded-full">
          <img
            src={`http://localhost:1337${item?.image[0]?.url}`}
            alt={item.name}
            className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-full"
          />
        </div>

        <h2 className="font-medium text-lg sm:text-xl text-[#1F2937] mt-3">
          {item.name}
        </h2>

        <p className="text-sm text-[#4B5563]">
          {item?.category?.name}
        </p>

      </Link>
    ))}

  </div>
</div>
  )
}
