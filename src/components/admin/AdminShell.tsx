"use client";

import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import { useSidebar } from "@/components/admin/SidebarContext";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* ✅ MAIN CONTENT SYNC */}
      <div
        className={`
          flex flex-col flex-1
          transition-all duration-300
          ${collapsed ? "ml-16" : "ml-64"}
        `}
      >
        <Topbar />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
