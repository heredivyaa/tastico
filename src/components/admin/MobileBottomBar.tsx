"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { bottomMenu } from "./menuConfig";
import { X } from "lucide-react";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* BOTTOM BAR */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f172a] border-t border-white/10 md:hidden">
        <div className="flex items-center justify-between h-16 px-2">
          {bottomMenu.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.activeMatch?.some((p) =>
                pathname.startsWith(p)
              ) ?? false;

            // MORE BUTTON
            if (item.children) {
              return (
                <button
                  key={item.id}
                  onClick={() => setOpen(true)}
                  className="flex flex-1 flex-col items-center justify-center text-gray-400"
                >
                  <Icon size={22} />
                  <span className="text-[11px] mt-0.5">
                    {item.name}
                  </span>
                </button>
              );
            }

            // NORMAL LINK
            return (
              <Link
                key={item.id}
                href={item.href!}
                className={`flex flex-1 flex-col items-center justify-center ${
                  isActive ? "text-orange-400" : "text-gray-400"
                }`}
              >
                <Icon size={22} />
                <span className="text-[11px] mt-0.5">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* BOTTOM SHEET */}
      {open && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl p-4 md:hidden">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">More</h3>
            <button onClick={() => setOpen(false)}>
              <X />
            </button>
          </div>

          <div className="space-y-3">
            {bottomMenu
              .find((i) => i.id === "more")
              ?.children?.map((child) => {
                const Icon = child.icon;

                return (
                  <Link
                    key={child.id}
                    href={child.href!}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100"
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">
                      {child.name}
                    </span>
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </>
  );
}
