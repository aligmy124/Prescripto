
import Link from "next/link";
import React from "react";
import { getCategories } from "./Speciality";

export default async function CategoryList() {
  const categoryRes = await getCategories();
  const categoryList = categoryRes.data;
  console.log(categoryList);
  return (
<div className="flex flex-col gap-3">
  {categoryList.map((item) => (
    <Link
      key={item.id}
      href={`/search/${item.name}`}
      className="text-[#1F2937] border border-[#B4B4B4] rounded-lg p-3
      text-sm sm:text-base
      hover:bg-[#E2E5FF] focus:bg-[#E2E5FF]
      transition"
    >
      {item.name}
    </Link>
  ))}
</div>
  );
}
