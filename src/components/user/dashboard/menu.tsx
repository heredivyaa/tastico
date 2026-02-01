import {
  LayoutDashboard,
  BookOpen,
  ShoppingCart,
  Bell,
  ChefHat,
} from "lucide-react";

export const dashboardMenu = [
  {
    label: "Dashboard",
    href: "/user/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Bookings",
    href: "/user/dashboard/booking/my",
    icon: BookOpen,
  },
  {
    label: "Cart",
    href: "/user/dashboard/cart",
    icon: ShoppingCart,
  },
  {
    label: "Notifications",
    href: "/user/dashboard/notifications",
    icon: Bell,
  },
];
