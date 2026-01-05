import DashBoardSidebar from "@/components/user/dashboard/DashBoardSidebar";
import MobileBottomBar from "@/components/user/dashboard/MobileBottomBar";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function UserDashBoardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromToken();

  if (!user || user.role !== "CUSTOMER") {
    redirect("/auth/login");
  }

  return (
    <div className="flex min-h-screen ">
      {/* Desktop Sidebar */}
      <DashBoardSidebar />

      {/* Page */}
      <main className="flex-1 pb-16 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Bar */}
      <MobileBottomBar />
    </div>
  );
}
