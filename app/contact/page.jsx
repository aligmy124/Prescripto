import Image from "next/image";
import React from "react";

export default function contact() {
  return (
<div className="mt-20 px-4 md:px-8 lg:px-16">
  {/* العنوان */}
  <div className="text-center mb-12">
    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700">
      Contact Us
    </h1>
  </div>

  {/* المحتوى */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
    {/* الصورة */}
    <div className="flex justify-center md:justify-start">
      <Image
        src="/assets/about_image.png"
        alt="about"
        width={400}
        height={400}
        className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto rounded-lg shadow-lg"
      />
    </div>

    {/* النصوص */}
    <div className="space-y-6 text-gray-600 leading-relaxed">
      <div>
        <h2 className="font-semibold text-xl md:text-2xl text-[#4B5563]">Our OFFICE</h2>
        <p className="text-[#4B5563] text-base md:text-lg">
          Prescripto Clinic <br /> S18 Heliopolis Street, 3rd Floor, Cairo, Egypt
        </p>
        <p className="text-[#4B5563] text-base md:text-lg">Tel: (+20) 1150671055</p>
        <p className="text-[#4B5563] text-base md:text-lg">Email: ag0355121@gmail.com</p>
      </div>

      <div>
        <h2 className="font-semibold text-xl md:text-2xl text-[#4B5563]">Careers at PRESCRIPTO</h2>
        <p className="text-[#4B5563] text-base md:text-lg">
          Learn more about our teams and job openings.
        </p>
      </div>
    </div>
  </div>
</div>
  );
}
