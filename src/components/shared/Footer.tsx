"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-10 pb-6">
      {/* DIVIDER */}
      <hr className="mb-8 mx-4 sm:mx-20 border-white/20" />

      {/* GRID */}
      <div
        className="
          max-w-7xl mx-auto
          px-4 sm:px-6
          grid grid-cols-2
          md:grid-cols-2
          lg:grid-cols-4
          gap-10
          text-center lg:text-left
        "
      >
        {/* BRAND */}
        <div className="space-y-4 flex flex-col items-center lg:items-start">
          <div className="relative w-[80px] sm:w-[95px] md:w-[110px] h-[44px] sm:h-[52px] md:h-[60px]">
            <Image
              src="/tasticoCap.svg"
              alt="TASTICO"
              fill
              sizes="(max-width: 640px) 80px,
           (max-width: 768px) 95px,
           110px"
              className="object-contain"
            />
          </div>

          <p className="text-sm text-primary-foreground/80 max-w-xs">
            Premium home-service platform for chefs, staff & catering.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>
              <Link href="/contact-us" className="hover:text-blue-500 transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/chefs" className="hover:text-blue-500 transition-colors">
                Our Chefs
              </Link>
            </li>
            <li>
              <Link href="/auth/login" className="hover:text-blue-500 transition-colors">
                Login / Register
              </Link>
            </li>
            <li>
              <Link href="/partner" className="hover:text-blue-500 transition-colors">
                Become a Partner
              </Link>
            </li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>
              <Link href="/contact-us" className="hover:text-blue-500 transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-blue-500 transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/policy" className="hover:text-blue-500 transition-colors">
                Policies
              </Link>
            </li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="flex flex-col items-center lg:items-start">
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-5 text-2xl">
            <a
              aria-label="Facebook"
              className="text-primary-foreground/80 hover:text-blue-500 transition-colors"
            >
              <FaFacebook />
            </a>
            <a
              aria-label="Instagram"
              className="text-primary-foreground/80 hover:text-pink-500 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              aria-label="Twitter"
              className="text-primary-foreground/80 hover:text-sky-400 transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="mt-12 text-center text-sm text-primary-foreground/60 px-4">
        © {new Date().getFullYear()} TASTICO. All rights reserved.
      </div>
    </footer>
  );
}
