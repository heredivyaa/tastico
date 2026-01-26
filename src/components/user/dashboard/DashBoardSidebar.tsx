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
        bg-card border-r border-border
        sticky top-0 h-screen
        overflow-y-auto
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* ---------- Header ---------- */}
      <div className="flex  items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <h2 className="text-lg font-semibold tracking-wide text-foreground">
            Dashboard
          </h2>
        )}

        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="
            p-2 rounded-md
            text-muted-foreground
            hover:bg-muted hover:text-foreground
            transition
          "
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* ---------- Navigation ---------- */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {dashboardMenu.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`
                flex items-center gap-3
                rounded-lg px-3 py-2
                text-sm font-medium
                transition-all
                ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }
              `}
            >
              <Icon size={20} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
