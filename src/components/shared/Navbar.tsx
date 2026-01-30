// components/shared/Navbar.tsx
import Link from "next/link";
import Image from "next/image";
import { getUserFromToken } from "@/lib/getUserFromToken";
import MobileNavbar from "@/components/shared/NavbarMobile";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const user = await getUserFromToken();
  const role = user?.role;

  const PUBLIC_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Apply for Partner", href: "/user/apply-for-partner" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const USER_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Apply for Partner", href: "/user/apply-for-partner" },
    { name: "Dashboard", href: "/user/dashboard" },
    { name: "Profile", href: "/user/dashboard/profile" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const PARTNER_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Dashboard", href: "/partner/dashboard" },
    { name: "Bookings", href: "/partner/bookings" },
    { name: "Profile", href: "/partner/profile" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const ADMIN_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Dashboard", href: "/admin/dashboard" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  let roleLinks = PUBLIC_LINKS;
  if (role === "CUSTOMER") roleLinks = USER_LINKS;
  if (role === "PARTNER") roleLinks = PARTNER_LINKS;
  if (role === "ADMIN" || role==="SUPER_ADMIN") roleLinks = ADMIN_LINKS;

  return (
    <header className="sticky  top-0 z-50 border-b bg-white backdrop-blur-md">
      <nav className="mx-auto flex items-center justify-between sm:mx-20 p-2 sm:px-1">

        {/* LOGO */}
        <Link href="/">
          <div className="relative w-[120px] sm:w-[150px] md:w-[180px] h-[30px] sm:h-8 md:h-10">
            <Image
              src="/tasticologo.png"
              alt="TASTICO"
              fill
              priority
              sizes="(max-width: 640px) 120px, (max-width: 768px) 150px, 180px"
              className="object-contain"
            />
          </div>
        </Link>


        <NavbarClient
          user={user}
          roleLinks={roleLinks}
          publicLinks={PUBLIC_LINKS}
        />

        <MobileNavbar
          user={user}
          roleLinks={roleLinks}
          publicLinks={PUBLIC_LINKS}
        />
      </nav>
    </header>
  );
}
