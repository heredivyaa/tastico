// src/app/api/notifications/list/route.ts
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET() {
  try {
    const user = await getUserFromToken();

    // 🔐 Unauthorized
    if (!user?.id) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
        route: "GET /api/notifications/list",
      });
    }

    const notifications = await prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });

    return sendResponse({
      success: true,
      message: "Notifications fetched successfully",
      data: notifications,
      route: "GET /api/notifications/list",
    });
  } catch (error) {
    return handlePrismaError(error, "GET /api/notifications/list");
  }
}
