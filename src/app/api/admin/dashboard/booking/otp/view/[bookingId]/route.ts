import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _req: Request,
  context: any,
) {
  try {

    const { bookingId } = await context.params;
    const admin = await getUserFromToken();
    if (!admin || (admin.role !== "ADMIN" && admin.role !== "SUPER_ADMIN")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });
    const otp = booking?.bookingOtp;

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
