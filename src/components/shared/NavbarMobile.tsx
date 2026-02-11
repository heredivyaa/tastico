"use client";

import Link from "next/link";
import { Menu, User, Bell, ShoppingCart } from "lucide-react";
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
import { useUnreadNotificationCount } from "@/hooks/notifications/useUnreadNotificationCount";
import { ThemeToggle } from "./ThemeToggle";

/* ------------------------------------------------------
   TYPES
------------------------------------------------------ */
export interface RoleLink {
  name: string;
  href: string;
}

export interface MobileNavbarProps {
  user: {
    id: string;
    name: string;
    role: string;
    userImage?: {
      url: string | null;
    } | null;
  } | null;

  roleLinks: RoleLink[];
  publicLinks: RoleLink[];
}

/* ------------------------------------------------------
   HELPER
------------------------------------------------------ */
function getInitials(name: string) {
  if (!name) return "??";
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ------------------------------------------------------
   COMPONENT
------------------------------------------------------ */
export default function MobileNavbar({
  user,
  roleLinks,
  publicLinks,
}: MobileNavbarProps) {
  const avatarUrl = user?.userImage?.url ?? null;
  const { data: count = 0 } = useUnreadNotificationCount();

  const role = user?.role?.toLowerCase();

  const cartHref =
    role === "customer"
      ? "/user/dashboard/cart"
      : "/admin/cart";

  return (
    <div className="md:hidden flex gap-2">
      {/* 🛒 CART (NEW) */} 
          {user && role !== "partner" && (
            <>
                <Link href={cartHref} className="flex text-primary-foreground items-center">
                  <ShoppingCart className="mr-1 h-5 w-5 opacity-70" />
                  Cart
                </Link>
            </>
          )}

        {/* Notifications */}
      <div className="flex items-center">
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
      </div>
      <DropdownMenu>
        {/* TRIGGER */}
        <DropdownMenuTrigger asChild>
          <button className="relative">
            <Avatar className="h-10 w-10 bg-muted text-muted-foreground">
              {user ? (
                avatarUrl ? (
                  <AvatarImage src={avatarUrl} alt={user.name} />
                ) : (
                  <AvatarFallback className="bg-muted text-foreground font-semibold">
                    {getInitials(user.name)}
                  </AvatarFallback>
                )
              ) : (
                <AvatarFallback className="bg-primary text-primary-foreground flex items-center justify-center">
                  <Menu className="h-5 w-5" />
                </AvatarFallback>
              )}
            </Avatar>

            
          </button>
        </DropdownMenuTrigger>

        {/* CONTENT */}
        <DropdownMenuContent
          align="end"
          className="w-56 mr-3 rounded-xl border bg-card shadow-lg"
        >
          {/* HEADER */}
          <DropdownMenuLabel className="flex justify-between items-center font-bold">
            <div>{user ? `Hi, ${user.name}` : "Welcome to TASTICO"}</div>
            <ThemeToggle />
          </DropdownMenuLabel>

          {user && (
            <p className="px-3 pb-2 text-xs text-muted-foreground">
              {user.role}
            </p>
          )}

          <DropdownMenuSeparator />

          {/* 🔔 NOTIFICATIONS */}
          {user && (
            <>
              <DropdownMenuItem asChild>
                <Link
                  href={`/${
                    role === "customer"
                      ? "user/dashboard"
                      : role
                  }/notifications`}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center">
                    <Bell className="mr-2 h-4 w-4 opacity-70" />
                    Notifications
                  </div>

                  {count > 0 && (
                    <span className="min-w-[18px] h-[18px] px-1 text-[11px] font-bold rounded-full bg-[#800020] text-white flex items-center justify-center">
                      {count > 9 ? "9+" : count}
                    </span>
                  )}
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
            </>
          )}

          {/* 🛒 CART (NEW) */}
          {user && role !== "partner" && (
            <>
              <DropdownMenuItem asChild>
                <Link href={cartHref} className="flex items-center">
                  <ShoppingCart className="mr-2 h-4 w-4 opacity-70" />
                  Cart
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
            </>
          )}

          {/* HOME */}
          <DropdownMenuItem asChild>
            <Link href="/" className="flex items-center">
              <User className="mr-2 h-4 w-4 opacity-70" />
              Home
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* PUBLIC LINKS */}
          <DropdownMenuLabel className="text-xs text-muted-foreground">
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

          <DropdownMenuSeparator />

          {/* ROLE LINKS */}
          {user && (
            <>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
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

          {/* LOGIN / LOGOUT */}
          {!user ? (
            <DropdownMenuItem asChild>
              <Link
                href="/auth/login"
                className="flex items-center font-semibold border"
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
