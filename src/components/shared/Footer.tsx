"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-8 pb-4">
      <hr className="mb-4 mx-2 sm:mx-20" />
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">

        {/* BRAND */}
        <div className="space-y-3">
          <Image
            src="/tasticoCap.svg"
            alt="TASTICO"
            width={110}
            height={60}
          />
          <p className="text-sm text-primary-foreground/80">
            Premium home-service platform for chefs, staff & catering.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>
              <Link
                href="/about"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/chefs"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
                Our Chefs
              </Link>
            </li>
            <li>
              <Link
                href="/auth/login"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
                Login / Register
              </Link>
            </li>
            <li>
              <Link
                href="/partner"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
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
              <Link
                href="/contact"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/policy"
                className="text-inherit hover:text-blue-500 transition-colors"
              >
                Policies
              </Link>
            </li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-4 text-2xl">
            <a
              href="#"
              aria-label="Facebook"
              className="text-primary-foreground/80 hover:text-blue-500 transition-colors"
            >
              <FaFacebook />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-primary-foreground/80 hover:text-blue-500 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-primary-foreground/80 hover:text-blue-500 transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="mt-10 text-center text-sm text-primary-foreground/60">
        © {new Date().getFullYear()} TASTICO. All rights reserved.
      </div>
    </footer>
  );
}
