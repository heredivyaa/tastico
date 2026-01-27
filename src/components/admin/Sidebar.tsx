"use client";

import Link from "next/link";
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
  { name: "Customers", icon: Users, href: "/admin/users" },
  { name: "Bookings & Events", icon: Calendar, href: "/admin/booking" },
  { name: "Finance", icon: Wallet, href: "/admin/finance" },
];

const manageMenu: MenuItem[] = [
  { name: "Menu Manager", icon: MenuIcon, href: "/admin/menu" },
  { name: "City Manager", icon: MapPin, href: "/admin/city/list" },
  { name: "Event Manager", icon: Calendar, href: "/admin/event/list" },
  { name: "Offers & Coupons", icon: Gift, href: "/admin/offers-coupons" },
  { name: "Hero Slider", icon: Image, href: "/admin/hero-slide" },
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
        ${collapsed ? "w-16" : "w-64"}
        bg-card text-foreground
        border-r border-border
        flex-col
        transition-all duration-300
      `}
    >
      {/* LOGO + TOGGLE */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-border">
        {!collapsed && (
          <span className="text-xl font-bold tracking-wide">
            Admin Panel
          </span>
        )}

        <button
          onClick={toggle}
          className="text-muted-foreground hover:text-foreground transition"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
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
              ${collapsed ? "justify-center" : "gap-3"}
              px-2 py-2 rounded-lg
              transition
              ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground hover:text-foreground"
              }
            `}
            title={collapsed ? item.name : undefined}
          >
            <div className="w-9 h-9 flex items-center justify-center">
              <Icon size={20} />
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
