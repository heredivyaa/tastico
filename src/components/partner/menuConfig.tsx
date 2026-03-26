import {
  LayoutDashboard,
  Calendar,
  User,
  Bell,
  Menu as MenuIcon,
} from "lucide-react";

export type MenuItem = {
  id: string;
  name: string;
  icon: any;
  href?: string;
  activeMatch?: string[];
  mobileOnly?: boolean;
  children?: MenuItem[];
};

export const bottomMenu: MenuItem[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/partner/dashboard",
    activeMatch: ["/partner/dashboard"],
  },
  {
    id: "bookings",
    name: "Bookings",
    icon: Calendar,
    href: "/partner/bookings",
    activeMatch: ["/partner/bookings"],
  },
  {
    id: "profile",
    name: "Profile",
    icon: User,
    href: "/partner/profile",
    activeMatch: ["/partner/profile"],
  },
  {
    id: "more",
    name: "More",
    icon: MenuIcon,
    mobileOnly: true,
    children: [
      {
        id: "notifications",
        name: "Notifications",
        icon: Bell,
        href: "/partner/notifications",
      },
    ],
  },
];
