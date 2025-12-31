import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@/generated/prisma/enums";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: Request,
  context:any,
) {
  try {
    const {id}=await context.params;
    const bookingId = id;

    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: true,
        customer: { include: { user: true } },
        bookingOtp: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    // ---------------- VALID STATE ----------------
    if (booking.status !== BookingStatus.ASSIGNED) {
      return NextResponse.json(
        { error: "Booking is not ready to be accepted" },
        { status: 400 }
      );
    }

    // ---------------- PARTNER OWNERSHIP ----------------
    const isAssignedPartner = booking.bookingPartners.some(
      (bp) => bp.partnerId === user.id
    );

    if (!isAssignedPartner) {
      return NextResponse.json(
        { error: "You are not assigned to this booking" },
        { status: 403 }
      );
    }

    // ---------------- PREVENT DUPLICATE OTP ----------------
    if (booking.bookingOtp) {
      return NextResponse.json(
        { error: "Booking already accepted" },
        { status: 400 }
      );
    }

    // ---------------- SAFETY: END TIME ----------------
    if (!booking.endTime || new Date(booking.endTime) <= new Date()) {
      return NextResponse.json(
        { error: "Invalid booking end time" },
        { status: 400 }
      );
    }

    // ---------------- GENERATE OTP ----------------
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.booking.update({
        where: { id: bookingId },
        data: {
          status: BookingStatus.CONFIRMED,
        },
      }),

      prisma.bookingStatusHistory.create({
        data: {
          bookingId,
          status: BookingStatus.CONFIRMED,
        },
      }),

      prisma.bookingOTP.create({
        data: {
          bookingId,
          arrivalOTP: otp,
          expiresAt: booking.endTime, // ✅ expires at service end time
        },
      }),
    ]);

    // ---------------- NOTIFY CUSTOMER ----------------
    await sendNotification({
      userId: booking.customer.user.id,
      title: "Partner is on the way",
      message: `Your arrival OTP is ${otp}`,
    });

    return NextResponse.json({
      success: true,
      message: "Booking accepted successfully",
    });

  } catch (error) {
    return handlePrismaError(error, "Accept Booking Route");
  }
}
