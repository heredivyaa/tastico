"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  Wallet,
  Settings,
  AlertTriangle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu as MenuIcon,
  MapPin,
  Gift,
  Image,
} from "lucide-react";

import { useSidebar } from "./SidebarContext";

/* ================= TYPES ================= */

type MenuItem = {
  name: string;
  icon: any;
  href: string;
};

/* ================= MENU CONFIG ================= */

const mainMenu: MenuItem[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
  { name: "Service Providers", icon: Briefcase, href: "/admin/partner/list" },
  { name: "Customers", icon: Users, href: "/admin/customers" },
  { name: "Bookings & Events", icon: Calendar, href: "/admin/booking" },
  { name: "Finance", icon: Wallet, href: "/admin/finance" },
];

const manageMenu: MenuItem[] = [
  { name: "Menu Manager", icon: MenuIcon, href: "/admin/menu" },
  { name: "City Manager", icon: MapPin, href: "/admin/city/list" },
  { name: "Event Manager", icon: Calendar, href: "/admin/event/list" },
  { name: "Offer Manager", icon: Gift, href: "/admin/offers/list" },
  { name: "Hero Slider", icon: Image, href: "/admin/hero-slide" },
];

const supportMenu: MenuItem[] = [
  { name: "Complaints", icon: AlertTriangle, href: "/admin/complaints" },
  { name: "Settings", icon: Settings, href: "/admin/settings" },
];

/* ================= SIDEBAR ================= */

export default function Sidebar() {
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className={`
        fixed top-0 left-0 z-40 h-screen
        hidden md:flex              /* ✅ hide on mobile */
        ${collapsed ? "w-16" : "w-64"}
        bg-[#0f172a] text-white
        flex-col
        transition-all duration-300
      `}
    >
      {/* LOGO + TOGGLE */}
      <div className="flex items-center justify-between px-4 py-5 mt-12 border-b border-white/10">
        {!collapsed && (
          <span className="text-2xl font-bold tracking-wide">
            TASTICO
          </span>
        )}

        <button
          onClick={toggle}
          className="text-gray-300 hover:text-white"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-2 py-4 overflow-y-auto space-y-6">
        <MenuSection title="MAIN" items={mainMenu} collapsed={collapsed} />
        <MenuSection title="MANAGE" items={manageMenu} collapsed={collapsed} />
        <MenuSection title="SUPPORT" items={supportMenu} collapsed={collapsed} />
      </nav>

      {/* LOGOUT */}
      <div className="p-4 border-t border-white/10">
        <button className="flex items-center gap-3 text-red-400 hover:text-red-500">
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

/* ================= MENU SECTION ================= */

function MenuSection({
  title,
  items,
  collapsed,
}: {
  title: string;
  items: MenuItem[];
  collapsed: boolean;
}) {
  return (
    <div className="space-y-2">
      {!collapsed && (
        <p className="px-3 text-xs text-gray-400 uppercase tracking-wide">
          {title}
        </p>
      )}

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`
              flex items-center
              ${collapsed ? "justify-center" : "gap-2"}
              px-2 py-1.5 rounded-md
              hover:bg-primary/90 transition
            `}
          >
            <div className="w-9 h-9 flex items-center justify-center">
              <Icon size={22} />
            </div>

            {!collapsed && (
              <span className="text-sm whitespace-nowrap">
                {item.name}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
