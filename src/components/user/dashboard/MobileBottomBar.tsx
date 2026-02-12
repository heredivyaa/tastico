"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardMenu } from "./menu";

export default function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <nav className="
      fixed bottom-0 left-0 right-0 z-50
      bg-card border-t border-border
      flex md:hidden backdrop-blur-md
    ">
      {dashboardMenu.map((item) => {
        const Icon = item.icon;

        const active =
          item.href === "/user/dashboard"
            ? pathname === item.href
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex-1 flex flex-col items-center justify-center
              py-2 text-xs font-medium transition
              ${
                active
                  ? "text-primary bg-muted"
                  : "text-muted-foreground hover:text-foreground"
              }
            `}
          >
            <Icon size={22} />
            <span className="mt-0.5">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
