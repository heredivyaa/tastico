"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background text-foreground border-t border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= TOP ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          <div className="lg:col-span-4 space-y-6">
            <div className="relative w-[140px] h-[50px]">
              <Image
                src="/tasticoCap.svg"
                alt="TASTICO"
                fill
                className="object-contain"
              />
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              The ultimate full-stack platform for on-demand gourmet services and
              automated ingredient delivery. Professionalism, served fresh.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-card text-card-foreground border border-border p-8 rounded-xl flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <h4 className="text-2xl font-bold tracking-tight mb-2">
                  Join the Taste Revolution
                </h4>
                <p className="text-muted-foreground text-sm">
                  Weekly curated menus and exclusive partner offers.
                </p>
              </div>

              <div className="w-full md:w-auto flex items-center gap-2 bg-input border border-border rounded-lg p-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="
                    bg-transparent px-4 py-2 text-sm outline-none w-full
                    text-foreground placeholder:text-muted-foreground
                  "
                />
                <button className="btn-primary rounded-md">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= LINKS ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-border pt-12">
          {[
            {
              title: "Company",
              links: [
                ["Our Story", "/about"],
                ["Elite Chefs", "/chefs"],
                ["Careers", "/careers"],
              ],
            },
            {
              title: "Services",
              links: [
                ["Event Booking", "/services/events"],
                ["Ingredient Mapping", "/services/ingredients"],
                ["Become a Partner", "/partner"],
              ],
            },
            {
              title: "Support",
              links: [
                ["Help Center", "/help"],
                ["Safety Protocols", "/safety"],
                ["Contact Us", "/contact"],
              ],
            },
          ].map((section) => (
            <div key={section.title} className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {section.title}
              </h4>
              <ul className="space-y-4 text-sm">
                {section.links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ================= SOCIAL ================= */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Connect
            </h4>
            <div className="flex gap-4">
              {[FaInstagram, FaLinkedin, FaTwitter].map((Icon, idx) => (
                <a
                  key={idx}
                  className="
                    w-10 h-10 rounded-lg
                    bg-muted border border-border
                    flex items-center justify-center
                    text-muted-foreground
                    hover:bg-accent hover:text-accent-foreground
                    transition-all
                  "
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-[11px] font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Tastico Platform. Built for Excellence.
          </p>

          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest">
            <Link href="/privacy" className="text-muted-foreground hover:text-primary transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-muted-foreground hover:text-primary transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
