import prisma from "@/lib/prisma";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@prisma/client";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function POST(
  req: Request,
  context: any
) {
  try {
    const { id } = await context.params;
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


    const partnerProfile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    })

    if (!partnerProfile) {
      return sendResponse({
        success: false,
        message: "Partner profile not found",
        status: 404,
      });
    }


    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: id },
      include: {
        bookingPartners: true,
        customer: { include: { user: true } },
      },
    });

    if (!booking || !booking.bookingOtp) {
      return sendResponse({
        success: false,
        message: "Booking or OTP not found",
        status: 404,
      });
    }

    // ---------------- VALID STATE ----------------
    if (booking.status !== BookingStatus.CONFIRMED) {
      return sendResponse({
        success: false,
        message: "Booking is not ready for arrival verification",
        status: 400,
      });
    }

    // ---------------- PARTNER OWNERSHIP ----------------
    const isAssignedPartner = booking.bookingPartners.some(
      (bp) => bp.partnerId === partnerProfile?.id
    );

    if (!isAssignedPartner) {
      return sendResponse({
        success: false,
        message: "You are not assigned to this booking",
        status: 403,
      });
    }

    // ---------------- OTP VALIDATION ----------------
    const record = booking.bookingOtp;
    if (!record) {
      return sendResponse({
        success: false,
        message: "Otp Record Not Found",
        status: 403,
      });
    }

    if (
      record.arrivalUsed ||
      record.arrivalOTP !== String(otp) ||
      new Date(record.expiresAt) < new Date()
    ) {
      return sendResponse({
        success: false,
        message: "Invalid or expired OTP",
        status: 400,
      });
    }

    // ---------------- GENERATE COMPLETION OTP ----------------
    const completionOtp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // ---------------- TRANSACTION ----------------
    await prisma.booking.update({
      where: { id },
      data: {
        status: BookingStatus.REACHED,
        statusHistory: {
          push: { status: BookingStatus.REACHED },
        },
        bookingOtp: {
          upsert: {
            update: {
              arrivalUsed: true,
              completionOTP: completionOtp,
              expiresAt: booking.endTime,
            },
            set: {
              ...record,
              arrivalUsed: true,
              completionOTP: completionOtp,
              expiresAt: booking.endTime,
            }
          }
        }
      },
    });


    // ---------------- NOTIFY CUSTOMER ----------------
    await sendNotification({
      userId: booking.customer.user.id,
      title: "Partner Arrived",
      message: `Your completion OTP is ${completionOtp}`,
      email: booking.customer.user.email,
    });

    return sendResponse({
      success: true,
      message: "Arrival OTP verified successfully",
      data: {},
    });
  } catch (error) {
    return handlePrismaError(error, "Arrival OTP Verification Route");
  }
}
