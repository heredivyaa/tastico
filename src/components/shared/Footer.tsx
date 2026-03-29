"use client";

import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-background text-foreground border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= TOP ================= */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">

          <div className="flex items-center justify-center p-0">
            <div className="flex relative w-[85px] h-[50px]">
              <Image
                src="/tasticoCap.svg"
                alt="Tastico Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <h3 className="text-4xl font-bold text-[#A11321]">Tastico</h3>
          </div>

          <p className="text-muted-foreground min-w-1/2 text-sm leading-relaxed max-w-sm">
            Trusted In Comfortable Occasions. Bringing professional chefs & hospitality experts to your home.
          </p>
        </div>

        {/* ================= LINKS ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-border pt-12">
          {[
            {
              title: "Company",
              links: [
                ["Our Story", "/contact-us"],
                ["Careers", "/"],
              ],
            },
            {
              title: "Services",
              links: [
                ["Event Booking", "/services/events"],
                ["services", "/services"],
                ["Become a Partner", "/user/apply-for-partner"],
              ],
            },
            {
              title: "Support",
              links: [
                ["Help Center", "/"],
                ["Safety Protocols", "/"],
                ["Contact Us", "/"],
                ["Cancellation Policy", "/cancellation-policy"],
              ],
            },
          ].map((section) => (
            <div key={section.title} className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {section.title}
              </h4>
              <ul className="space-y-4 text-sm">
                {section.links.map(([label, href]) => (
                  <li key={label}>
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
            <div>
              <p>📞 +91-6209628084</p>
            </div>
            <div className="flex gap-4">
              {[
                {
                  Icon: FaInstagram,
                  href: "https://www.instagram.com/tastico_official/",
                  label: "Instagram",
                },
                {
                  Icon: FaLinkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                {
                  Icon: FaTwitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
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

          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest relative z-10">
            <Link
              href="/privacy-policy"
              className="text-muted-foreground hover:text-primary transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-muted-foreground hover:text-primary transition"
            >
              Terms of Service
            </Link>
            <Link
              href="/cancellation-policy"
              className="text-muted-foreground hover:text-primary transition"
            >
              Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
