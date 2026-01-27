"use client";

import Link from "next/link";
import { Menu, User, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import LogoutButton from "./LogoutButton";
import { useUnreadNotificationCount } from "@/hooks/notifications/useUnreadNotificationCount";
import { ThemeToggle } from "./ThemeToggle";

export default function MobileNavbar({ user, roleLinks, publicLinks }: any) {
  const avatarUrl = user?.userImage?.url ?? null;
  const { data: count = 0 } = useUnreadNotificationCount();

  const getInitials = (name: string) =>
    name.split(" ").length === 1
      ? name.slice(0, 2).toUpperCase()
      : (name[0] + name.split(" ")[1][0]).toUpperCase();

  return (
    <div className="md:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="relative">
            <Avatar className="h-10 w-10 bg-gray-100 text-[#800020]">
              {user ? (
                avatarUrl ? <AvatarImage src={avatarUrl} /> : <AvatarFallback className="text-white">{getInitials(user.name)}</AvatarFallback>
              ) : (
                <AvatarFallback className="bg-[#800020] text-white">
                  <Menu className="h-5 w-5" />
                </AvatarFallback>
              )}
            </Avatar>

            {user && count > 0 && (
              <span className="absolute top-1 -right-1 min-w-[18px] h-[18px] bg-[#800020] text-white text-xs font-bold rounded-full flex items-center justify-center">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="bg-white border rounded-xl shadow-lg w-56">
          <DropdownMenuLabel className="flex justify-between items-center text-[#800020] font-bold">
            {user ? `Hi, ${user.name}` : "Welcome to TASTICO"}
            <div>
              <ThemeToggle/>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          {[...publicLinks, ...(user ? roleLinks : [])].map((link) => (
            <DropdownMenuItem key={link.name} asChild>
              <Link href={link.href} className="flex items-center text-[#800020]">
                <User className="mr-2 h-4 w-4 opacity-70 text-[#800020]" />
                {link.name}
              </Link>
            </DropdownMenuItem>
          ))}

          <DropdownMenuSeparator />
          {user ? <LogoutButton /> : <Link href="/auth/login">Login</Link>}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
