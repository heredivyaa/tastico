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
import { Bell, ChevronDown, User } from "lucide-react";
import { useUnreadNotificationCount } from "@/hooks/notifications/useUnreadNotificationCount";

export default function NavbarClient({
  user,
  roleLinks,
  publicLinks
}: any) {
  const { data: count = 0 } = useUnreadNotificationCount();

  let userName = user?.name ?? "User";
  if(userName=='customer') userName='user';
  const profileImage = user?.userImage?.url ?? null;

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    return parts.length === 1
      ? parts[0].slice(0, 2).toUpperCase()
      : (parts[0][0] + parts[1][0]).toUpperCase();
  };

  if (!user) {
    return (
      <div className="hidden md:flex items-center gap-4">
        <div className="hidden md:flex items-center gap-6" >

          {/* NAV LINKS */}
          {publicLinks.map((link: any) => (
            <Link key={link.name} href={link.href} className="font-medium">
              {link.name}
            </Link>
          ))}

        </div>
        <div>
          <Link
            href="/auth/login"
            className="px-5 py-2 bg-[#800020] text-white rounded-full"
          >
            Login / Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden md:flex items-center gap-6">

      {/* NAV LINKS */}
      {roleLinks.map((link: any) => (
        <Link key={link.name} href={link.href} className="font-medium">
          {link.name}
        </Link>
      ))}

      {/* NOTIFICATIONS */}
      <Link href={`/${user.role.toLowerCase()=='customer'?'user/dashboard':user.role.toLowerCase()}/notifications`} className="relative">
        <Bell className="h-6 w-6" />

        {count > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px]
            bg-red-600 text-white text-xs font-bold rounded-full
            flex items-center justify-center">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </Link>

      {/* PROFILE */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2">
            <Avatar>
              {profileImage ? (
                <AvatarImage src={profileImage} />
              ) : (
                <AvatarFallback>{getInitials(userName)}</AvatarFallback>
              )}
            </Avatar>
            <ChevronDown className="h-4 w-4" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="border shadow-lg rounded-xl bg-white/60 backdrop-blur-md">
          <DropdownMenuLabel>Hi, {userName}</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {roleLinks.map((link: any) => (
            <DropdownMenuItem key={link.name} asChild>
              <Link href={link.href}>
                <User className="h-4 w-4 mr-2" />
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
