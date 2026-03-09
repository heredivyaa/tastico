"use client";

import MobileBottomBar from "@/components/admin/MobileBottomBar";
import MobileHeader from "@/components/admin/MobileHeader";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import { useSidebar } from "./SidebarContext";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div
        className={`
          flex flex-col flex-1
          transition-all duration-300
          ml-0
          ${collapsed ? "md:ml-16" : "md:ml-64"}
        `}
      >
        {/* MOBILE HEADER */}
        <MobileHeader />

        {/* <Topbar /> */}

        {/* MAIN CONTENT */}
        <main className="md:p-20 pb-20 pt-20 md:pt-4 md:pb-4">
          {children}
        </main>

        {/* MOBILE NAV */}
        <MobileBottomBar />
      </div>
    </div>
  );
}
