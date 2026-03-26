"use client";

import MobileBottomBar from "@/components/partner/MobileBottomBar";
import MobileHeader from "@/components/partner/MobileHeader";
import Sidebar from "./Sidebar";
import { useSidebar } from "./SidebarContext";

export default function PartnerShell({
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
