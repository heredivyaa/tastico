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

  if (!bookingOtp || bookingOtp.arrivalOTP !== otp)
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

  await prisma.booking.update({
    where: { id },
    data: {
      bookingOtp: {
        upsert: {
          update: { arrivalUsed: true },
          set: {
            ...bookingOtp,
            arrivalUsed: true
          }
        }
      }
    }
  });

  await prisma.booking.update({
    where: { id: id },
    data: {
      status: BookingStatus.REACHED,
      statusHistory: { push: { status: BookingStatus.REACHED } },
    },
  });

  return NextResponse.json({ success: true });
}
