"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function Navbar() {
  const pathname=usePathname();
  const isActive = (path) =>
    pathname === path
      ? "text-[#5F6FFF] font-semibold border-b-2 border-[#5F6FFF]"
      : "text-[#1F2937] hover:text-[#5F6FFF]";
  return (
    <nav className="hidden md:flex items-center gap-6">
      <Link href="/" className={isActive("/")}>
        Home
      </Link>
      <Link href="/search" className={isActive("/search")}>
        All Doctors
      </Link>
      <Link href="/about" className={isActive("/about")}>
        About
      </Link>
      <Link href="/contact" className={isActive("/contact")}>
        Contact
      </Link>
    </nav>
  );
}
