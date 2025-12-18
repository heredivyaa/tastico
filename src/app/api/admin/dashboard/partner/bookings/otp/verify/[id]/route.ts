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
    where: { bookingId: id},
  });

  if (!bookingOtp || bookingOtp.arrivalOTP !== otp)
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

  await prisma.bookingOTP.update({
    where: { bookingId: id },
    data: { arrivalUsed: true },
  });

  await prisma.booking.update({
    where: { id: id },
    data: {
      status: BookingStatus.REACHED,
      statusHistory: { create: { status: BookingStatus.REACHED } },
    },
  });

  return NextResponse.json({ success: true });
}
