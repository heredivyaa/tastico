import { getUserFromToken } from "@/lib/getUserFromToken";
import { redirect } from "next/navigation";
import { SidebarProvider } from "@/components/admin/SidebarContext";
import AdminShell from "@/components/admin/AdminShell";
import { UserRole } from "@/generated/prisma/enums";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromToken();

  console.log('current User:- ',user);

  if (!user) redirect("/auth/login");

  const allowedRoles: UserRole[] = ["ADMIN", "SUPER_ADMIN"];

  if (!allowedRoles.includes(user.role)) {
    redirect("/auth/login");
  }

  return (
    <SidebarProvider>
      <AdminShell>{children}</AdminShell>
    </SidebarProvider>
  );
}
