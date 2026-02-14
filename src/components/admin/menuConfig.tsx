// components/admin/menuConfig.ts
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  Menu as MenuIcon,
  MapPin,
  Gift,
  Image,
} from "lucide-react";

export type MenuItem = {
  id: string;
  name: string;
  icon: any;
  href?: string;            // optional for parent
  activeMatch?: string[];
  mobileOnly?: boolean;
  children?: MenuItem[];    // 👈 important
};

export const bottomMenu: MenuItem[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin/dashboard",
    activeMatch: ["/admin/dashboard"],
  },
  {
    id: "bookings",
    name: "Bookings",
    icon: Calendar,
    href: "/admin/booking",
    activeMatch: ["/admin/booking"],
  },
  {
    id: "partners",
    name: "Partners",
    icon: Briefcase,
    href: "/admin/partner/list",
    activeMatch: ["/admin/partner"],
  },
  {
    id: "users",
    name: "Users",
    icon: Users,
    href: "/admin/users",
    activeMatch: ["/admin/users"],
  },

  // 👇 MORE (mobile menu)
  {
    id: "more",
    name: "More",
    icon: MenuIcon,
    mobileOnly: true,
    children: [
      {
        id: "dashboard",
        name: "Dashboard",
        icon: LayoutDashboard,
        href: "/admin/dashboard",
      },
      {
        id: "menu",
        name: "Menu Manager",
        icon: MenuIcon,
        href: "/admin/menu",
      },
      {
        id: "city",
        name: "City Manager",
        icon: MapPin,
        href: "/admin/city/list",
      },
      {
        id: "event",
        name: "Event Manager",
        icon: Calendar,
        href: "/admin/event/list",
      },
      {
        id: "offers",
        name: "Offer Manager",
        icon: Gift,
        href: "/admin/offers-coupons",
      },
      {
        id: "hero",
        name: "Hero Slider",
        icon: Image,
        href: "/admin/hero-slide",
      },
      {
        id: "admins",
        name: "Admins Manager",
        icon: Users,
        href: "/admin/manage-admins",
      },
    ],
  },
];
