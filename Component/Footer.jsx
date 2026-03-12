import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "lucide-react";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#5F6FFF] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo + Description */}
          <div>
            <h2 className="text-3xl font-bold mb-4 tracking-wide">
              Prescripto
            </h2>

            <p className="text-sm text-blue-100 leading-relaxed">
              Prescripto helps patients easily connect with professional
              doctors, book appointments, and manage their healthcare journey
              with convenience and trust.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Company</h3>

            <ul className="space-y-3 text-sm text-blue-100">
              <li>
                <a
                  href="/about"
                  className="hover:text-white transition duration-200"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="/careers"
                  className="hover:text-white transition duration-200"
                >
                  Careers
                </a>
              </li>

              <li>
                <a
                  href="/blog"
                  className="hover:text-white transition duration-200"
                >
                  Blog
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="hover:text-white transition duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Services</h3>

            <ul className="space-y-3 text-sm text-blue-100">
              <li>
                <a
                  href="/doctors"
                  className="hover:text-white transition duration-200"
                >
                  Find Doctors
                </a>
              </li>

              <li>
                <a
                  href="/appointments"
                  className="hover:text-white transition duration-200"
                >
                  Book Appointment
                </a>
              </li>

              <li>
                <a
                  href="/my-bookings"
                  className="hover:text-white transition duration-200"
                >
                  My Bookings
                </a>
              </li>

              <li>
                <a
                  href="/faq"
                  className="hover:text-white transition duration-200"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Follow Us</h3>

            <div className="flex flex-col gap-3 text-sm text-blue-100">
              <a
                href="#"
                className="hover:text-white transition duration-200 flex items-center gap-2"
              >
                <FacebookIcon/> Facebook
              </a>

              <a
                href="#"
                className="hover:text-white transition duration-200 flex items-center gap-2"
              >
                <TwitterIcon/> Twitter
              </a>

              <a
                href="#"
                className="hover:text-white transition duration-200 flex items-center gap-2"
              >
                <InstagramIcon/> Instagram
              </a>

              <a
                href="#"
                className="hover:text-white transition duration-200 flex items-center gap-2"
              >
                <LinkedinIcon/> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex justify-between border-t border-blue-400/30 mt-14 pt-6 gap-3 text-sm text-blue-100">
          <p className="subheading text-white">
            © {new Date().getFullYear()} Prescripto. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="/terms" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
