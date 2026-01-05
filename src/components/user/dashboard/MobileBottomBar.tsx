"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardMenu } from "./menu";

export default function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t flex md:hidden">
      {dashboardMenu.map((item) => {
        const active = pathname.startsWith(item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 flex flex-col items-center py-2 text-xs
              ${active ? "text-black" : "text-gray-400"}
            `}
          >
            <Icon size={22} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
