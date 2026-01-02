import Link from "next/link";
import { getUserFromToken } from "@/lib/getUserFromToken";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

import LogoutButton from "@/components/shared/LogoutButton";
import { ChevronDown, User } from "lucide-react";
import MobileNavbar from "@/components/shared/NavbarMobile";
import Image from "next/image";

export default async function Navbar() {
  const user = await getUserFromToken();
  const isAuthenticated = !!user;

  const role = user?.role;
  const userName = user?.name ?? "User";

  // ----------------------------------------
  // PROFILE IMAGE (ONLY FROM user.userImage)
  // ----------------------------------------
  const profileImage = user?.userImage?.url ?? null;

  // ----------------------------------------
  // PUBLIC LINKS
  // ----------------------------------------
  const PUBLIC_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Apply for Partner", href: "/user/apply-for-partner" },
    { name: "contact-Us", href: "/contact-us" },
  ];

  // ----------------------------------------
  // CUSTOMER LINKS
  // ----------------------------------------
  const USER_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Bookings", href: "/user/booking/my" },
    { name: "Profile", href: "/user/profile/index" },
    { name: "Apply for Partner", href: "/user/apply-for-partner" },
    { name: "Dashboard", href: "/user/dashboard" },
  ];

  // ----------------------------------------
  // PARTNER LINKS
  // ----------------------------------------
  const PARTNER_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Dashboard", href: "/partner/dashboard" },
    { name: "Bookings", href: "/partner/bookings" },
    { name: "Profile", href: "/partner/profile" },
  ];

  // ----------------------------------------
  // ADMIN LINKS
  // ----------------------------------------
  const ADMIN_LINKS = [
    { name: "Services", href: "/services" },
    { name: "Dashboard", href: "/admin/dashboard" },
    { name: "Partners", href: "/admin/partner/list" },
    { name: "Offers", href: "/admin/offers/list" },
    { name: "Coupons", href: "/admin/coupons/list" },
  ];

  // ----------------------------------------
  // ROLE-BASED LINKS
  // ----------------------------------------
  let roleLinks = PUBLIC_LINKS;

  if (role === "CUSTOMER") roleLinks = USER_LINKS;
  if (role === "PARTNER") roleLinks = PARTNER_LINKS;
  if (role === "ADMIN") roleLinks = ADMIN_LINKS;

  // ----------------------------------------
  // USER INITIALS
  // ----------------------------------------
  const getInitials = (name: string) => {
    if (!name) return "??";
    const parts = name.split(" ").filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <header className="w-full border-b bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-md">
      <nav className="max-w-7xl mx-auto p-2 ms:px-6 py-2 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/">
          <div className="relative w-[120px] sm:w-[150px] md:w-[180px] h-[30px] sm:h-[36px] md:h-[40px]">
            <Image
              src="/tasticologo.png"
              alt="TOSTICO"
              fill
              sizes="(max-width: 640px) 120px,
           (max-width: 768px) 150px,
           180px"
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-8">

          {roleLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-[#800020] font-medium"
            >
              {link.name}
            </Link>
          ))}

          <Link href="/contact-us" className="text-gray-700 hover:text-[#800020] font-medium">
            Contact Us
          </Link>

          {!isAuthenticated ? (
            // LOGIN BUTTON
            <Link
              href="/auth/login"
              className="px-5 py-2 bg-[#800020] text-white rounded-full font-semibold hover:bg-[#a00030]"
            >
              Login / Register
            </Link>
          ) : (
            // DROPDOWN PROFILE MENU
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 pl-4 border-l border-gray-300 cursor-pointer">
                  <Avatar>
                    {profileImage ? (
                      <AvatarImage src={profileImage} />
                    ) : (
                      <AvatarFallback>{getInitials(userName)}</AvatarFallback>
                    )}
                  </Avatar>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-56 bg-white/60 backdrop-blur-md" align="end">
                <DropdownMenuLabel className="font-bold">
                  Hi, {userName}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                {roleLinks.map((link) => (
                  <DropdownMenuItem key={link.name} asChild>
                    <Link href={link.href} className="flex items-center gap-2">
                      <User className="h-4 w-4 text-red-700    opacity-70" />
                      {link.name}
                    </Link>
                  </DropdownMenuItem>
                ))}

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                  <LogoutButton />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* MOBILE NAVBAR */}
        <MobileNavbar user={user} roleLinks={roleLinks} publicLinks={PUBLIC_LINKS} />
      </nav>
    </header>
  );
}
