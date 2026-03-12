
import React from 'react'
import useGetData from './useGetData';
import Link from 'next/link';
export const metadata = {
  title: "Speciality of Medicine",
};
export default async function DoctorsList() {
    const doctorsRes=await useGetData();
    const doctorsLists=doctorsRes.data
    console.log(doctorsLists);
  return (
    <div className='flex flex-col justify-center items-center mt-20 gap-4 '>
        <h2 className='text-xl font-normal md:text-5xl text-[#1F2937] md:font-medium text-center'>Top Doctors to Book </h2>
        <p className='font-extralight text-[#1F2937] text-sm text-center'>Simply browse through our extensive list of trusted doctors.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {doctorsLists.map((item)=>(
                <Link href={`/singleDoctor/${item.documentId}`} className="flex flex-col py-4 hover:scale-105 transition duration" key={item.id}>
                <div className="bg-linear-to-b from-[#AFC1DC] #E2E5ED  p-5 rounded-lg">
                    <img src={`http://localhost:1337${item?.image[0]?.url}`} alt={item.name} width={100} height={100} className=' w-50 h-50 rounded-full'/>
                </div>
                <h2 className='font-medium text-2xl text-[#1F2937]'>{item.name}</h2>
                <p className='font-normal text-sm text-[#4B5563]'>{item?.category?.name}</p>
                </Link>
            ))}
        </div>
    </div>
  )
}
