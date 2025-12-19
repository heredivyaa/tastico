import { getUserFromToken } from "@/lib/getUserFromToken";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function PartnerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


    const user = await getUserFromToken();

  if (!user) return redirect("/auth/login");

  if (user.role !== "PARTNER") return redirect("/auth/login");




  return children;
}
