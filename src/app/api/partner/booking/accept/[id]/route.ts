import prisma from "@/lib/prisma";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@prisma/client";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function PUT(req: Request, context: any) {
  try {
    const { id: bookingId } = await context.params;

    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    /* ---------------- PARTNER PROFILE ---------------- */
    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!partner) {
      return sendResponse({
        success: false,
        message: "Partner profile not found",
        status: 404,
      });
    }

    /* ---------------- BOOKING ---------------- */
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: true,
        customer: { include: { user: true } },
      },
    });

    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    /* ---------------- ASSIGNMENT CHECK ---------------- */
    const assignment = booking.bookingPartners.find(
      (bp) => bp.partnerId === partner.id
    );

    if (!assignment) {
      return sendResponse({
        success: false,
        message: "You are not assigned to this booking",
        status: 403,
      });
    }

    /* ---------------- ALREADY ACCEPTED ---------------- */
    if (assignment.accepted) {
      return sendResponse({
        success: false,
        message: "You have already accepted this booking",
        status: 400,
      });
    }

    /* ---------------- TIME SAFETY ---------------- */
    if (new Date(booking.endTime) <= new Date()) {
      return sendResponse({
        success: false,
        message: "Booking has already expired",
        status: 400,
      });
    }

    /* ---------------- GENERATE OTP (ONCE) ---------------- */
    const otp =
      booking.bookingOtp?.arrivalOTP ??
      Math.floor(100000 + Math.random() * 900000).toString();

    /* ---------------- TRANSACTION ---------------- */
    // MongoDB/Prisma: Update embedded statusHistory and bookingOtp via Booking model
    const needsOtpCreation = !booking.bookingOtp;
    const isFirstAcceptance = booking.status !== BookingStatus.CONFIRMED;

    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        bookingPartners: {
          updateMany: {
            where: { partnerId: partner.id },
            data: { accepted: true }
          }
        },
        ...(needsOtpCreation ? {
          bookingOtp: {
            set: {
              arrivalOTP: otp,
              expiresAt: booking.endTime,
              arrivalUsed: false,
              completionUsed: false
            }
          }
        } : {}),
        ...(isFirstAcceptance ? {
          status: BookingStatus.CONFIRMED,
          statusHistory: {
            push: { status: BookingStatus.CONFIRMED }
          }
        } : {})
      }
    });

    /* ---------------- NOTIFY CUSTOMER ---------------- */
    await sendNotification({
      userId: booking.customer.user.id,
      title: "Partner Accepted Booking",
      message: `Your service partner has accepted the booking. Arrival OTP: ${otp}`,
      email: booking.customer.user.email,
    });

    return sendResponse({
      success: true,
      message: "Booking accepted successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "PUT /api/bookings/[id]/accept");
  }
}
