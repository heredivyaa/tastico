import { BookingStatus } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  context:any
) {
  const { otp } = await req.json();
  const {id}=await context.params;

  const bookingOtp = await prisma.bookingOTP.findUnique({
    where: { bookingId: id },
  });

  if (!bookingOtp || bookingOtp.completionOTP !== otp)
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

  await prisma.booking.update({
    where: { id: id },
    data: {
      status: BookingStatus.COMPLETED,
      statusHistory: { create: { status: BookingStatus.COMPLETED } },
    },
  });

  return NextResponse.json({ success: true });
}
