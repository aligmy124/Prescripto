import Link from "next/link";
import React from "react";
export const getCategories = async () => {
  const res = await fetch("http://localhost:1337/api/categories?populate=*", {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

export const metadata = {
  title: "Speciality of Medicine",
};

export default async function Speciality() {
  const categoryRes = await getCategories();
  const categoryList = categoryRes.data;
  console.log(categoryList);
  return (
    <div className="flex flex-col justify-center items-center mt-20 gap-4 ">
      <h2 className="text-xl font-normal md:text-5xl text-[#1F2937] md:font-medium text-center">
        Find by Speciality{" "}
      </h2>
      <p className="font-extralight text-[#1F2937] text-sm text-center">
        Simply browse through our extensive list of trusted doctors, <br />
        schedule your appointment hassle-free.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
        {categoryList.map((item) => (
          <Link
            href={`/search/${item.name}`}
            key={item.id}
            className="flex flex-col justify-center items-center py-4"
          >
            <div className="bg-linear-to-b from-[#AFC1DC] #E2E5ED  p-5 rounded-full">
              <img
                src={`http://localhost:1337${item.icon[0].url}`}
                alt={item.name || ""}
                width={item.icon[0].width}
                height={item.icon[0].height}
                className=" w-12 h-12 rounded-full"
              />
            </div>
            <h2 className="text-sm font-normal">{item.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
