"use client";

import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LogoutButton from "@/components/shared/LogoutButton";
import { Bell, ChevronDown, ShoppingCart, User } from "lucide-react";
import { useUnreadNotificationCount } from "@/hooks/notifications/useUnreadNotificationCount";
import { ThemeToggle } from "./ThemeToggle";


export default function NavbarClient({ user, roleLinks, publicLinks }: any) {
  const { data: count = 0 } = useUnreadNotificationCount();

  const userName = user?.name ?? "User";
  const profileImage = user?.userImage?.url ?? null;

  const getInitials = (name: string) =>
    name.split(" ").length === 1
      ? name.slice(0, 2).toUpperCase()
      : (name[0] + name.split(" ")[1][0]).toUpperCase();

  /* ---------- GUEST ---------- */
  if (!user) {
    return (
      <div className="hidden md:flex items-center gap-4 text-[#800020]">
        {publicLinks.map((link: any) => (
          <Link key={link.name} href={link.href} className="font-medium hover:opacity-80 text-[#800020]">
            {link.name}
          </Link>
        ))}

        <Link
          href="/auth/login"
          className="px-5 py-2 rounded-full bg-[#800020] text-white hover:opacity-90"
        >
          Login / Register
        </Link>
        <ThemeToggle />
      </div>
    );
  }

  const role=user.role.toLowerCase();
  /* ---------- AUTH ---------- */
  return (
    <div className="hidden md:flex items-center gap-4 text-[#800020]">
      <div className="flex items-center gap-4">
        {roleLinks.map((link: any) => (
          <Link key={link.name} href={link.href} className="font-medium text-[#800020] hover:opacity-80">
            {link.name}
          </Link>
        ))}
      </div>

      {/* Notifications */}
      <Link
        href={`/${role === "customer" ? "user/dashboard" : role === "super_admin" ? "admin" : role}/notifications`}
        className="relative"
      >
        <Bell className="h-6 w-6 text-[#800020] hover:opacity-80" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-[#800020] text-white  hover:opacity-80 text-xs font-bold rounded-full flex items-center justify-center">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </Link>

      <div>

        {role !== "partner" ? 
        <Link
          href={`${role==="customer"?'/user/dashboard/cart':'/admin/cart'}`}
          className="relative flex items-center justify-center gap-1 hover:opacity-80"
        >
          <ShoppingCart className="h-6 w-6 text-[#800020]" />
          <p className="text-[#800020]">Cart</p>
        </Link> : null}
      </div>

      {/* Profile */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1 text-[#800020]">
            <Avatar>
              {profileImage ? (
                <AvatarImage src={profileImage} />
              ) : (
                <AvatarFallback className="bg-gray-100 text-[#800020]">
                  {getInitials(userName)}
                </AvatarFallback>
              )}
            </Avatar>
            <ChevronDown className="h-4 w-4 opacity-70" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="bg-white border rounded-xl shadow-lg">
          <DropdownMenuLabel className=" text-[#800020] font-bold">

            <div className="flex justify-between items-center gap-4">
              <div>
                {userName}
                <p className="text-[10px]">{user.role}</p>
              </div>
              <ThemeToggle />
            </div>

          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          {roleLinks.map((link: any) => (
            <DropdownMenuItem key={link.name} asChild>
              <Link href={link.href} className="flex items-center text-[#800020]">
                <User className="h-4 w-4 mr-2 opacity-70 text-[#800020]" />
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
    </div>
  );
}
