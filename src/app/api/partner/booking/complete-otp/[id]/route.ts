import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  context: any
) {
  try {
    const { id } = await context.params;
    const { otp } = await req.json();

    const record = await prisma.bookingOTP.findUnique({
      where: { bookingId: id },
    });

    if (!record || record.completionOTP !== otp || record.completionUsed) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    await prisma.bookingOTP.update({
      where: { bookingId: id },
      data: { completionUsed: true },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return handlePrismaError(error, "Complete OTP Verification Failed");
  }
}
