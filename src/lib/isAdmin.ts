import { getUserFromToken } from "@/lib/getUserFromToken";

export async function isAdmin() {
  const user = await getUserFromToken();

  if (!user) return false;

  return user.role === "ADMIN" || user.role==='SUPER_ADMIN';
}
