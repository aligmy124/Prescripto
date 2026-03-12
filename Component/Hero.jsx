import Image from "next/image";
import React from "react";
import headerImg from "../public/assets/header_img.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function Hero() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
          <div>
            <div className="max-w-lg md:max-w-none">
              <h2 className="text-2xl font-semibold text-[#5F6FFF]  sm:text-3xl">
                Your Health, Just a Click Away
              </h2>

              <p className="mt-4 text-gray-700">
                Search, compare, and book appointments with top doctors anytime,
                anywhere.Access quality healthcare from the comfort of your
                home.
              </p>
              <Link
                href="/about"
                className="inline-block mt-5 px-6 py-3 bg-[#5F6FFF] text-white font-medium text-center rounded-full hover:bg-[#4A54E1] transition-colors duration-300"
              >
                Explore Now
              </Link>
            </div>
          </div>
          <div>
            <Image src={headerImg} alt="mainImage" className="rounded" />
          </div>
        </div>
      </div>
    </section>
  );
}
