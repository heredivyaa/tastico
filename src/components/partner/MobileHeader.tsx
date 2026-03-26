"use client";

import Link from "next/link";
import Image from "next/image";
import { User, Bell, LogOut } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { bottomMenu } from "./menuConfig";

export default function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* MOBILE HEADER */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 md:hidden">
        <div className="flex items-center justify-between h-16 px-4">
          {/* LOGO */}
          <Link href="/partner/dashboard" className="flex items-center gap-2">
            <Image
              src="/tasticologo.png"
              alt="TASTICO"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className="text-lg font-bold text-gray-800">TASTICO</span>
          </Link>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-3">
            <Link href="/partner/notifications" className="relative p-2 rounded-full hover:bg-gray-100">
              <Bell size={20} className="text-gray-600" />
            </Link>
            
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <User size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* MENU OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* SLIDE-IN MENU */}
      {menuOpen && (
        <div className="fixed top-0 right-0 z-50 w-64 h-full bg-white shadow-lg md:hidden transform transition-transform">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-lg">Partner Menu</h3>
          </div>

          <nav className="p-4 space-y-2">
            {bottomMenu
              .filter((item) => !item.children)
              .map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.activeMatch?.some((p) => pathname.startsWith(p)) ?? false;

                return (
                  <Link
                    key={item.id}
                    href={item.href!}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      isActive
                        ? "bg-orange-50 text-orange-600"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{item.name}</span>
                  </Link>
                );
              })}

            {/* MORE ITEMS */}
            {bottomMenu
              .find((i) => i.id === "more")
              ?.children?.map((child) => {
                const Icon = child.icon;

                return (
                  <Link
                    key={child.id}
                    href={child.href!}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100"
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{child.name}</span>
                  </Link>
                );
              })}

             <Link
                href="/auth/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 p-3 mt-4 text-red-500 rounded-lg hover:bg-red-50"
              >
                <LogOut size={20} />
                <span className="text-sm font-medium">Logout</span>
              </Link>
          </nav>
        </div>
      )}
    </>
  );
}
