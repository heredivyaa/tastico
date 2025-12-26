import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access",
          data: null,
        },
        { status: 401 }
      );
    }

    // ---------------- FETCH NOTIFICATIONS ----------------
    const notifications = await prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });

    // ---------------- RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Notifications fetched successfully",
        data: {
          notifications,
          total: notifications.length,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "PARTNER_NOTIFICATIONS_LIST");
  }
}
