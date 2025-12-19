import { getUserFromToken } from "@/lib/getUserFromToken";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async  function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;

}>)


{


  const user = await getUserFromToken();

  if (!user) return redirect("/auth/login");

  if (user.role !== "CUSTOMER") return redirect("/auth/login");
  return children;
}
