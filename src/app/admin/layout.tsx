import { getUserFromToken } from "@/lib/getUserFromToken";
import { redirect } from "next/navigation";
import { SidebarProvider } from "@/components/admin/SidebarContext";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromToken();

  if (!user) redirect("/auth/login");
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
  redirect("/auth/login");
}
 

  return (
    <SidebarProvider>
      <AdminShell>{children}</AdminShell>
    </SidebarProvider>
  );
}
