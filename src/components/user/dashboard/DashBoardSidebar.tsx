"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { dashboardMenu } from "./menu";

export default function DashBoardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  /* ---------------- Restore collapse state ---------------- */
  useEffect(() => {
    const stored = localStorage.getItem("user_sidebar_collapsed");
    if (stored) setCollapsed(stored === "true");
  }, []);

  /* ---------------- Persist collapse state ---------------- */
  useEffect(() => {
    localStorage.setItem("user_sidebar_collapsed", String(collapsed));
  }, [collapsed]);

  return (
    <aside
      className={`
        hidden md:flex flex-col
        sticky top-0 h-screen
        bg-card/50 backdrop-blur-xl border-r border-primary/10
        transition-all duration-500 ease-in-out
        ${collapsed ? "w-20" : "w-72"}
      `}
    >
      {/* ---------- Header ---------- */}
      <div className="flex items-center justify-between px-6 py-8">
        {!collapsed && (
          <span className="text-xl font-black tracking-tighter text-primary">
            DASHBOARD
          </span>
        )}

        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="p-2 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* ---------- Navigation ---------- */}
      <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
        {dashboardMenu.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`
                flex items-center
                ${collapsed ? "justify-center" : "gap-4"}
                mx-2 px-3 py-3 rounded-2xl
                transition-all duration-300
                ${
                  active
                    ? "bg-gradient-main text-primary-foreground shadow-lg shadow-primary/30"
                    : "hover:bg-primary/5 text-muted-foreground hover:text-primary"
                }
              `}
            >
              <div className={`flex items-center justify-center ${active ? "scale-110" : ""}`}>
                <Icon size={22} strokeWidth={active ? 2.5 : 2} />
              </div>
              
              {!collapsed && (
                <span className={`text-sm font-bold tracking-tight ${active ? "opacity-100" : "opacity-80"}`}>
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
