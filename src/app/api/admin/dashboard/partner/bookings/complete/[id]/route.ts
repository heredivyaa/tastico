import { BookingStatus } from "@prisma/client";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  context: any
) {
  const { otp } = await req.json();
  const { id } = await context.params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    select: { bookingOtp: true }
  });
  const bookingOtp = booking?.bookingOtp;

  if (!bookingOtp || bookingOtp.completionOTP !== otp)
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

  await prisma.booking.update({
    where: { id: id },
    data: {
      status: BookingStatus.COMPLETED,
      statusHistory: { push: { status: BookingStatus.COMPLETED } },
      bookingOtp: {
        upsert: {
          update: { completionUsed: true },
          set: {
            ...bookingOtp,
            completionUsed: true
          }
        }
      }
    },
  });

  return NextResponse.json({ success: true });
}
