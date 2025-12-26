import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  _req: Request,
  context:any
) {
  try {
    const {id}=await context.params;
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

    // ---------------- VALIDATE OWNERSHIP ----------------
    const notification = await prisma.notification.findUnique({
      where: { id:id },
      select: { userId: true },
    });

    if (!notification || notification.userId !== user.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Notification not found",
          data: null,
        },
        { status: 404 }
      );
    }

    // ---------------- UPDATE ----------------
    await prisma.notification.update({
      where: { id: id },
      data: { seen: true },
    });

    // ---------------- RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Notification marked as seen",
        data: null,
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "PARTNER_NOTIFICATION_MARK_SEEN");
  }
}
