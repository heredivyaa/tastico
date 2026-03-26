import { getUserFromToken } from "@/lib/getUserFromToken";
import { redirect } from "next/navigation";
import { SidebarProvider } from "@/components/partner/SidebarContext";
import PartnerShell from "@/components/partner/PartnerShell";

export const dynamic = "force-dynamic";

export default async function PartnerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


    const user = await getUserFromToken();

  if (!user) return redirect("/auth/login");

  if (user.role !== "PARTNER") return redirect("/auth/login");




  return (
    <SidebarProvider>
      <PartnerShell>{children}</PartnerShell>
    </SidebarProvider>
  );
}
