"use client";

import React from 'react'
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dashboardMenu } from "./menu";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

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
    localStorage.setItem(
      "user_sidebar_collapsed",
      String(collapsed)
    );
  }, [collapsed]);

  return (
    <aside
      className={`hidden md:flex flex-col bg-white border-r min-h-screen
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* ---------- Header ---------- */}
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <h2 className="text-lg font-semibold tracking-wide">
            User Panel
          </h2>
        )}

        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="p-2 rounded-md hover:bg-gray-100 transition"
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
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all
                ${
                  active
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
              title={collapsed ? item.label : undefined}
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
