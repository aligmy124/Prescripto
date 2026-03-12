"use client";
import { CircleXIcon, MenuIcon } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";
import React from "react";
import Navbar from "./Navbar";
import {
  LogoutLink,
  RegisterLink,
} from "@kinde-oss/kinde-auth-nextjs/components";
import { Button } from "@/components/ui/button";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  // User
  const { user } = useKindeBrowserClient();
  console.log("user: ", user);

  return (
    <div className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-gray-800">
            <span className="text-[#000B6D]">Prescripto</span>
          </Link>
          <Navbar />

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <CircleXIcon size={25} /> : <MenuIcon size={25} />}
          </button>
          <div className="hidden md:flex">
            {!user ? (
              <Button className="bg-[#5F6FFF] text-white px-5 py-2 rounded-full hover:bg-[#4A54E1] transition-colors duration-300">
                <RegisterLink postLoginRedirectURL="/">Create Account</RegisterLink>
              </Button>
            ) : (
              <Popover>
                <PopoverTrigger>
                  <Image
                    src={user.picture}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full cursor-pointer border-2 border-gray-300 hover:border-[#5F6FFF] transition"
                    alt="user"
                  />
                </PopoverTrigger>

                <PopoverContent
                  align="start"
                  className="w-48 bg-white shadow-lg rounded-lg p-3 flex flex-col gap-2"
                >
                  {/* صورة واسم المستخدم */}
                  <div className="flex items-center gap-3 border-b pb-2 mb-2">
                    <Image
                      src={user.picture}
                      width={35}
                      height={35}
                      className="w-9 h-9 rounded-full"
                      alt="user"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {user.given_name}
                      </p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>

                  {/* روابط مباشرة */}
                  <Link
                    href="/profile"
                    className="cursor-pointer hover:bg-[#EAEFFF] rounded-md p-2 transition text-sm text-gray-700"
                  >
                    Profile
                  </Link>

                  <Link
                    href={`/MyBooking/${user.email}`}
                    className="cursor-pointer hover:bg-[#EAEFFF] rounded-md p-2 transition text-sm text-gray-700"
                  >
                    My Bookings
                  </Link>

                  <LogoutLink className="cursor-pointer hover:bg-[#FFE5E5] text-red-600 rounded-md p-2 transition text-sm">
                      Logout
                  </LogoutLink>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="flex flex-col items-center bg-white shadow-md py-4 md:hidden">
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-800 mx-4"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-gray-600 hover:text-gray-800 mx-4"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            All Doctors
          </Link>
          <Link
            href="/search"
            className="text-gray-600 hover:text-gray-800 mx-4"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-600 hover:text-gray-800 mx-4"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            Contact
          </Link>
        </nav>
      )}
    </div>
  );
}
