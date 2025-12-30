import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@/generated/prisma/enums";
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

    if (!record || record.arrivalOTP !== otp || record.arrivalUsed) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    const completionOtp = Math.floor(100000 + Math.random() * 900000).toString();

    await prisma.bookingOTP.update({
      where: { bookingId: id },
      data: {
        arrivalUsed: true,
        completionOTP: completionOtp,
        expiresAt: new Date(Date.now() + 90 * 60 * 1000),
      },
    });

    await prisma.booking.update({
      where: { id: id },
      data: { status: BookingStatus.REACHED },
    });

    // 🔔 Notify CUSTOMER
    const booking = await prisma.booking.findUnique({
      where: { id: id },
      include: { customer: { include: { user: true } } },
    });

    await sendNotification({
      userId: booking!.customer.user.id,
      title: "Service Started",
      message: `Completion OTP is ${completionOtp}`,
    });

    return NextResponse.json({ success: true ,data:{}});

  } catch (error) {
    return handlePrismaError(error, "Reach OTP Verification Failed");
  }
}
