import Image from "next/image";
import React from "react";

export default function About() {
  return (
<div className="mt-20 px-4 md:px-8 lg:px-16">
  {/* العنوان */}
  <div className="text-center mb-12">
    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700">
      About Us
    </h1>
  </div>

  {/* المحتوى */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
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
      <p className="text-base md:text-lg">
        Welcome to <span className="font-semibold text-[#1E40AF]">Prescripto</span>, 
        your trusted partner in managing your healthcare needs conveniently and efficiently. 
        At Prescripto, we understand the challenges individuals face when it comes to 
        scheduling doctor appointments and managing their health records.
      </p>

      <p className="text-base md:text-lg">
        Prescripto is committed to excellence in healthcare technology. We continuously 
        strive to enhance our platform, integrating the latest advancements to improve 
        user experience and deliver superior service. Whether you're booking your first 
        appointment or managing ongoing care, Prescripto is here to support you every step 
        of the way.
      </p>

      <h2 className="font-semibold text-xl md:text-2xl text-gray-800">Our Vision</h2>

      <p className="text-base md:text-lg">
        Our vision at Prescripto is to create a seamless healthcare experience for every user. 
        We aim to bridge the gap between patients and healthcare providers, making it easier 
        for you to access the care you need, when you need it.
      </p>
    </div>
  </div>
</div>

  );
}
