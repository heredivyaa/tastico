import prisma from "@/lib/prisma";
import { UserRole } from "@/generated/prisma/enums";

type NotifyAdminsParams = {
  title: string;
  message: string;
};

export async function notifyAdmins({
  title,
  message,
}: NotifyAdminsParams) {
  try {
    // 1️⃣ Fetch all admins
    const admins = await prisma.user.findMany({
      where: { role: UserRole.ADMIN },
      select: { id: true },
    });

    if (admins.length === 0) return;

    // 2️⃣ Create notifications
    await prisma.notification.createMany({
      data: admins.map((admin) => ({
        userId: admin.id,
        title,
        message,
      })),
    });
  } catch (error) {
    console.error("Admin notification failed:", error);
    throw new Error("Failed to notify admins");
  }
}
