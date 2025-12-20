"use client";

import Link from "next/link";
import { Menu, User } from "lucide-react";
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
import LogoutButton from "./LogoutButton";

// ------------------------------------------------------
// TYPES (MATCHES YOUR USER MODEL)
// ------------------------------------------------------
export interface RoleLink {
  name: string;
  href: string;
}

export interface MobileNavbarProps {
  user: {
    id: string;
    name: string;
    role: string;

    // ✔ Correct profile image field
    userImage?: {
      url: string | null;
    } | null;
  } | null;

  roleLinks: RoleLink[];
  publicLinks: RoleLink[];
}

// ------------------------------------------------------
// HELPER FOR INITIALS
// ------------------------------------------------------
function getInitials(name: string) {
  if (!name) return "??";
  const parts = name.split(" ").filter(Boolean);

  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// ------------------------------------------------------
// MOBILE NAVBAR COMPONENT
// ------------------------------------------------------
export default function MobileNavbar({ user, roleLinks, publicLinks }: MobileNavbarProps) {
  
  // ✔ FINAL FIX: ONLY TAKE IMAGE FROM user.userImage
  const avatarUrl = user?.userImage?.url ?? null;

  return (
    <div className="md:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center">
            <Avatar className="h-10 w-10 bg-gray-200">

              {/* LOGGED IN - SHOW USER IMAGE OR INITIALS */}
              {user ? (
                avatarUrl ? (
                  <AvatarImage src={avatarUrl} alt={user.name} />
                ) : (
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                )
              ) : (
                /* NOT LOGGED IN - MENU ICON */
                <AvatarFallback className="bg-[#800020] text-white flex items-center justify-center">
                  <Menu className="h-5 w-5" />
                </AvatarFallback>
              )}

            </Avatar>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-56 mr-3 border shadow-lg rounded-xl bg-white/60 backdrop-blur-md"
        >
          {/* HEADER */}  
          <DropdownMenuLabel className="font-bold">
            {user ? `Hi, ${user.name}` : "Welcome to TASTICO"}
          </DropdownMenuLabel>

          {user && (
            <p className="px-3 pb-2 text-xs text-gray-500">{user.role}</p>
          )}

          <DropdownMenuSeparator />

          {/* HOME */}
          <DropdownMenuItem asChild>
            <Link href="/" className="flex items-center">
              <User className="mr-2 h-4 w-4 opacity-70" />
              Home
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* PUBLIC LINKS */}
          <DropdownMenuLabel className="text-xs text-gray-500">
            Public Options
          </DropdownMenuLabel>

          {publicLinks.map((link) => (
            <DropdownMenuItem key={link.name} asChild>
              <Link href={link.href} className="flex items-center">
                <User className="mr-2 h-4 w-4 opacity-70" />
                {link.name}
              </Link>
            </DropdownMenuItem>
          ))}

          <DropdownMenuItem asChild>
            <Link href="/about" className="flex items-center">
              <User className="mr-2 h-4 w-4 opacity-70" />
              Contact Us
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* ROLE-BASED LINKS */}
          {user && (
            <>
              <DropdownMenuLabel className="text-xs text-gray-500">
                My Dashboard
              </DropdownMenuLabel>

              {roleLinks.map((link) => (
                <DropdownMenuItem key={link.name} asChild>
                  <Link href={link.href} className="flex items-center">
                    <User className="mr-2 h-4 w-4 opacity-70" />
                    {link.name}
                  </Link>
                </DropdownMenuItem>
              ))}

              <DropdownMenuSeparator />
            </>
          )}

          {/* LOGIN OR LOGOUT */}
          {!user ? (
            <DropdownMenuItem asChild>
              <Link
                href="/auth/login"
                className="flex items-center text-[#800020] font-semibold"
              >
                <User className="mr-2 h-4 w-4" />
                Login / Register
              </Link>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem asChild>
              <LogoutButton />
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
