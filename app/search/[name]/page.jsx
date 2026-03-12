import Link from "next/link";
import React from "react";

const getDoctor = async (category) => {
  const res = await fetch(
    "http://localhost:1337/api/doctors?populate=*&filters[category][name][$contains]=" +
      category,
  );
  if (!res.ok) throw new Error("Failed to fetch doctor");
  return res.json();
};

export async function generateMetadata({params}){
  const {name}=await params;
  return{
  title:`${name} Department`
}
}



export default async function page({ params }) {
  console.log(params);
  const { name } = await params;
  const doctorRes = await getDoctor(name);
  const doctor = doctorRes.data;
  console.log(doctor);

  return (
    <div className="flex gap-3">
      {doctor.map((item) => (
        <Link href={`/singleDoctor/${item.documentId}`} className="py-4" key={item.id}>
          <div className="bg-linear-to-b from-[#AFC1DC] #E2E5ED  p-5 rounded-lg">
            <img
              src={`http://localhost:1337${item?.image[0]?.url}`}
              alt={item.name}
              width={100}
              height={100}
              className=" w-50 h-50 rounded-full"
            />
          </div>
          <h2 className="font-medium text-2xl text-[#1F2937]">{item.name}</h2>
          <p className="font-normal text-sm text-[#4B5563]">
            {item?.category?.name}
          </p>
        </Link>
      ))}
    </div>
  );
}
