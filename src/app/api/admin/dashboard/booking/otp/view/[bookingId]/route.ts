import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _req: Request,
  context:any,
) {
  try {

    const {bookingId}=await context.params;
    const admin = await getUserFromToken();
    if (!admin || (admin.role !== "ADMIN" && admin.role !== "SUPER_ADMIN")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const otp = await prisma.bookingOTP.findUnique({
      where: { bookingId: bookingId },
      select: {
        arrivalOTP: true,
        arrivalUsed: true,
        completionOTP: true,
        completionUsed: true,
        expiresAt: true,
      },
    });

    if (!otp) {
      return NextResponse.json(
        { error: "OTP not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: otp });
  } catch (err) {
    return handlePrismaError(err);
  }
}
