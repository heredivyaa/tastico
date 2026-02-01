// src/app/api/notifications/mark-read/route.ts
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request,context:any) {
  try {
    const {id:notificationId}=await context.params;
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
        id:notificationId
      },
      data: {
        seen: true,
      },
    });

    return sendResponse({
      success: true,
      message: "notifications marked as read",
      route: "POST /api/notifications/mark-read",
      status:200
    });
  } catch (error) {
    return handlePrismaError(
      error,
      "POST /api/notifications/[id]/mark-read"
    );
  }
}
