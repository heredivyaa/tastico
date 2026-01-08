import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { BookingStatus } from "@/generated/prisma/enums";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  context:any
) {
  try {
    const {id}=await  context.params;
    const bookingId =id;

    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    // ---------------- UPDATE BOOKING ----------------
    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: BookingStatus.COMPLETED,
      },
    });

    return sendResponse({
      success: true,
      message: "Booking completed successfully",
      data: {},
    });
  } catch (error) {
    return handlePrismaError(error, "COMPLETE_BOOKING");
  }
}