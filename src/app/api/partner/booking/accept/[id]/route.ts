import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@/generated/prisma/enums";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function PUT(
  req: Request,
  context:any
) {
  try {
    const { id: bookingId } =await context.params;

    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
        route: "PUT /api/bookings/[id]/accept",
      });
    }

    // ---------------- PARTNER PROFILE ----------------
    const partnerProfile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!partnerProfile) {
      return sendResponse({
        success: false,
        message: "Partner profile not found",
        status: 404,
        route: "PUT /api/bookings/[id]/accept",
      });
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
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
        route: "PUT /api/bookings/[id]/accept",
      });
    }

    // ---------------- VALID STATE ----------------
    if (booking.status !== BookingStatus.ASSIGNED) {
      return sendResponse({
        success: false,
        message: "Booking is not ready to be accepted",
        status: 400,
        route: "PUT /api/bookings/[id]/accept",
      });
    }

    // ---------------- PARTNER OWNERSHIP ----------------
    const isAssignedPartner = booking.bookingPartners.some(
      (bp) => bp.partnerId === partnerProfile.id
    );

    if (!isAssignedPartner) {
      return sendResponse({
        success: false,
        message: "You are not assigned to this booking",
        status: 403,
        route: "PUT /api/bookings/[id]/accept",
      });
    }

    // ---------------- PREVENT DUPLICATE OTP ----------------
    if (booking.bookingOtp) {
      return sendResponse({
        success: false,
        message: "Booking already accepted",
        status: 400,
        route: "PUT /api/bookings/[id]/accept",
      });
    }

    // ---------------- SAFETY: END TIME ----------------
    if (new Date(booking.endTime) <= new Date()) {
      return sendResponse({
        success: false,
        message: "Invalid Booking end time or expire Date",
        status: 400,
        route: "PUT /api/bookings/[id]/accept",
      });
    }

    // ---------------- GENERATE OTP ----------------
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction(async (tx) => {
      await tx.booking.update({
        where: { id: bookingId },
        data: { status: BookingStatus.CONFIRMED },
      });

      await tx.bookingStatusHistory.create({
        data: {
          bookingId,
          status: BookingStatus.CONFIRMED,
        },
      });

      await tx.bookingOTP.create({
        data: {
          bookingId,
          arrivalOTP: otp,
          expiresAt: booking.endTime,
        },
      });
    });

    // ---------------- NOTIFY CUSTOMER ----------------
    await sendNotification({
      userId: booking.customer.user.id,
      title: "Partner is on the way",
      message: `Your arrival OTP is ${otp}`,
      email: booking.customer.user.email,
    });

    return sendResponse({
      success: true,
      message: "Booking accepted successfully",
      route: "PUT /api/bookings/[id]/accept",
    });
  } catch (error) {
    return handlePrismaError(error, "PUT /api/bookings/[id]/accept");
  }
}
