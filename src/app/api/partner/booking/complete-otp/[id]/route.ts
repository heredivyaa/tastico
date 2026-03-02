import prisma from "@/lib/prisma";
import { BookingStatus } from "@prisma/client";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function POST(
  req: Request,
  context: any
) {
  try {
    const { id: bookingId } = await context.params;
    const { otp } = await req.json();

    // ---------------- AUTH (PARTNER) ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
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
      });
    }

    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: true,
      },
    });

    const record = booking?.bookingOtp;

    if (!booking || !record) {
      return sendResponse({
        success: false,
        message: "Booking or OTP not found",
        status: 404,
      });
    }

    // ---------------- VALID STATE ----------------
    if (
      booking.status !== BookingStatus.REACHED &&
      booking.status !== BookingStatus.IN_PROGRESS
    ) {
      return sendResponse({
        success: false,
        message: "Booking is not ready for completion",
        status: 400,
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
      });
    }

    // ---------------- OTP VALIDATION ----------------
    if (
      record.completionUsed ||
      record.completionOTP !== String(otp) ||
      new Date(record.expiresAt) < new Date()
    ) {
      return sendResponse({
        success: false,
        message: "Invalid or expired OTP",
        status: 400,
      });
    }

    // ---------------- TRANSACTION ----------------
    // MongoDB/Prisma: Update embedded statusHistory and bookingOtp via Booking model
    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: BookingStatus.COMPLETED,
        statusHistory: {
          push: { status: BookingStatus.COMPLETED }
        },
        bookingOtp: {
          set: {
            ...record,
            completionUsed: true,
          }
        }
      }
    });

    return sendResponse({
      success: true,
      message: "Service completed successfully",
      data: {},
    });
  } catch (error) {
    return handlePrismaError(error, "COMPLETE_BOOKING_OTP");
  }
}
