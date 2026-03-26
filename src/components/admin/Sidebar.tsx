"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  Image as ImageIcon,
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
  { name: "Customers", icon: Users, href: "/admin/users" },
  { name: "Bookings & Events", icon: Calendar, href: "/admin/booking" },
  { name: "Finance", icon: Wallet, href: "/admin/finance" },
];

const manageMenu: MenuItem[] = [
  { name: "Menu Manager", icon: MenuIcon, href: "/admin/menu" },
  { name: "City Manager", icon: MapPin, href: "/admin/city/list" },
  { name: "Event Manager", icon: Calendar, href: "/admin/event/list" },
  { name: "Offers & Coupons", icon: Gift, href: "/admin/offers-coupons" },
  { name: "Hero Slider", icon: ImageIcon, href: "/admin/hero-slide" },
  { name: "Admin Manager", icon: Users, href: "/admin/manage-admins" },
];

const supportMenu: MenuItem[] = [
  { name: "Complaints", icon: AlertTriangle, href: "/admin/complaints" },
  { name: "Settings", icon: Settings, href: "/admin/settings" },
];

/* ================= SIDEBAR ================= */

export default function Sidebar() {
  const { collapsed, toggle } = useSidebar();
  const pathname = usePathname();

  return (
    <aside
      className={`
        fixed top-0 left-0 z-40 h-screen
        hidden md:flex
        ${collapsed ? "w-20" : "w-72"}
        bg-card/50 backdrop-blur-xl text-foreground
        border-r border-primary/10
        flex-col
        transition-all duration-500 ease-in-out
      `}
    >
      {/* LOGO + TOGGLE */}
      <div className="flex items-center mt-10 justify-between px-2 py-8">
        {!collapsed && (
          <Image src="/tasticoCap.svg" alt="Tastico" width={50} height={50} />
        )}

        <button
          onClick={toggle}
          className="p-2 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-2 py-4 overflow-y-auto space-y-6">
        <MenuSection
          title="Main"
          items={mainMenu}
          collapsed={collapsed}
          pathname={pathname}
        />
        <MenuSection
          title="Manage"
          items={manageMenu}
          collapsed={collapsed}
          pathname={pathname}
        />
        <MenuSection
          title="Support"
          items={supportMenu}
          collapsed={collapsed}
          pathname={pathname}
        />
      </nav>

      {/* LOGOUT */}
      <div className="p-4 border-t border-border">
        <button className="flex items-center gap-3 text-destructive hover:opacity-80 transition">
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
  pathname,
}: {
  title: string;
  items: MenuItem[];
  collapsed: boolean;
  pathname: string;
}) {
  return (
    <div className="space-y-2">
      {!collapsed && (
        <p className="px-3 text-xs text-muted-foreground uppercase tracking-wide">
          {title}
        </p>
      )}

      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.href);

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`
              flex items-center
              ${collapsed ? "justify-center" : "gap-4"}
              mx-3 px-3 py-3 rounded-2xl
              transition-all duration-300
              ${active
                ? "bg-gradient-main text-primary-foreground shadow-lg shadow-primary/30"
                : "hover:bg-primary/5 text-muted-foreground hover:text-primary"
              }
            `}
            title={collapsed ? item.name : undefined}
          >
            <div className={`flex items-center justify-center ${active ? "scale-110" : ""}`}>
              <Icon size={22} strokeWidth={active ? 2.5 : 2} />
            </div>

            {!collapsed && (
              <span className={`text-sm font-bold tracking-tight ${active ? "opacity-100" : "opacity-80"}`}>
                {item.name}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
