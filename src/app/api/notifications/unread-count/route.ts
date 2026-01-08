// src/app/api/notifications/unread-count/route.ts
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const user = await getUserFromToken();

    // 🔐 Not logged in → unread count is 0
    if (!user?.id) {
      return sendResponse({
        success: true,
        message: "User not authenticated",
        data: { count: 0 },
        route: "GET /api/notifications/unread-count",
      });
    }

    const count = await prisma.notification.count({
      where: {
        userId: user.id,
        seen: false,
      },
    });

    return sendResponse({
      success: true,
      message: "Unread notification count fetched",
      data: { count },
      route: "GET /api/notifications/unread-count",
    });
  } catch (error) {
    return handlePrismaError(
      error,
      "GET /api/notifications/unread-count"
    );
  }
}
