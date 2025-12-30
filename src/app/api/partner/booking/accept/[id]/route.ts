import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: Request,
  context: any
) {
  try {
    const { id } = await context.params;
    const booking = await prisma.booking.update({
      where: { id: id },
      data: { status: BookingStatus.CONFIRMED },
      include: { customer: { include: { user: true } } },
    });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await prisma.bookingOTP.create({
      data: {
        bookingId: booking.id,
        arrivalOTP: otp,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    // 🔔 Notify CUSTOMER (OTP visible in app)
    await sendNotification({
      userId: booking.customer.user.id,
      title: "Partner is on the way",
      message: `Your arrival OTP is ${otp}`,
    });

    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return handlePrismaError(error, "Accept Booking Failed");
  }
}
