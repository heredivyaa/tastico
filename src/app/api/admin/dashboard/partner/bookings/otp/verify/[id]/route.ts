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

  if (!bookingOtp || bookingOtp.arrivalOTP !== otp)
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

  await prisma.bookingOTP.update({
    where: { bookingId: params.id },
    data: { arrivalUsed: true },
  });

  await prisma.booking.update({
    where: { id: params.id },
    data: {
      status: BookingStatus.REACHED,
      statusHistory: { create: { status: BookingStatus.REACHED } },
    },
  });

  return NextResponse.json({ success: true });
}
