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
      <div className="hidden md:flex items-center gap-4 text-foreground">
        {publicLinks.map((link: any) => (
          <Link key={link.name} href={link.href} className="font-semibold hover:text-primary transition-colors">
            {link.name}
          </Link>
        ))}

        <Link
          href="/auth/login"
          className="btn-primary px-4 py-2 rounded-full"
        >
          Login / Register
        </Link>
        <ThemeToggle />
      </div>
    );
  }

  const role = user.role.toLowerCase();
  /* ---------- AUTH ---------- */
  return (
    <div className="hidden md:flex items-center gap-6 text-foreground">
      <div className="flex items-center gap-6">
        {roleLinks.map((link: any) => (
          <Link key={link.name} href={link.href} className="font-semibold hover:text-primary transition-colors">
            {link.name}
          </Link>
        ))}
      </div>

      {/* Notifications */}
      <Link
        href={`/${role === "customer" ? "user/dashboard" : role === "super_admin" ? "admin" : role}/notifications`}
        className="relative hover:scale-110 transition-transform"
      >
        <Bell className="h-6 w-6 text-primary" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </Link>

      <div>

        {role !== "partner" ?
          <Link
            href={`${role === "customer" ? '/user/dashboard/cart' : '/admin/cart'}`}
            className="relative flex items-center justify-center gap-2 hover:text-primary transition-colors"
          >
            <ShoppingCart className="h-6 w-6 text-primary" />
            <p className="font-semibold">Cart</p>
          </Link> : null}
      </div>

      {/* Profile */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1 text-[#800020] outline-none">
            <Avatar className="h-9 w-9">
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

        <DropdownMenuContent className="bg-card border-primary/20 rounded-2xl shadow-2xl p-2 min-w-[220px] z-100 max-h-[85vh] overflow-y-auto">
          <DropdownMenuLabel className="p-3">
            <div className="flex justify-between items-center gap-4">
              <div>
                <p className="text-foreground font-bold">{userName}</p>
                <p className="text-[10px] text-primary uppercase tracking-wider font-semibold">{user.role}</p>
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
