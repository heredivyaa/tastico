import { BookingStatus } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { otp } = await req.json();

  const bookingOtp = await prisma.bookingOTP.findUnique({
    where: { bookingId: params.id },
  });

  if (!bookingOtp || bookingOtp.completionOTP !== otp)
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

  await prisma.booking.update({
    where: { id: params.id },
    data: {
      status: BookingStatus.COMPLETED,
      statusHistory: { create: { status: BookingStatus.COMPLETED } },
    },
  });

  return NextResponse.json({ success: true });
}
