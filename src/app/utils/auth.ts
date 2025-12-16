import { getUserFromToken } from "@/lib/getUserFromToken";

export async function requireAdmin() {
  const user = await getUserFromToken();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
  return user;
}
