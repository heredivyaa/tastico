// src/app/api/notifications/mark-read/route.ts
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST() {
  try {
    const user = await getUserFromToken();

    // 🔐 Unauthorized
    if (!user?.id) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
        route: "POST /api/notifications/mark-read",
      });
    }

    await prisma.notification.updateMany({
      where: {
        userId: user.id,
        seen: false,
      },
      data: {
        seen: true,
      },
    });

    return sendResponse({
      success: true,
      message: "All notifications marked as read",
      route: "POST /api/notifications/mark-read",
    });
  } catch (error) {
    return handlePrismaError(
      error,
      "POST /api/notifications/mark-read"
    );
  }
}
