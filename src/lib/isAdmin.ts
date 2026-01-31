import { getUserFromToken } from "@/lib/getUserFromToken";

export async function isAdmin() {
  const user = await getUserFromToken();

  if (!user) return false;
  console.log(user.role);

  const admin=user.role === "ADMIN";
  const superAdmin=user.role==='SUPER_ADMIN';

  const isadmin=admin||superAdmin;

  return isadmin ;
}
