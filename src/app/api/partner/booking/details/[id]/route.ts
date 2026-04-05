import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { calculatePartnerServiceCommission } from "@/app/utils/helpers/calculatePartnerServiceCommission";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { ServiceCategory } from "@prisma/client";

export async function GET(req: Request, context: any) {
  try {
    const { id: bookingId } = await context.params;

    /* ---------------- AUTH ---------------- */
    const authPartner = await getUserFromToken();
    if (!authPartner || authPartner.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized access",
        status: 401,
      });
    }

    /* ---------------- PARTNER PROFILE ---------------- */
    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: authPartner.id },
    });

    if (!partner) {
      return sendResponse({
        success: false,
        message: "Partner profile not found",
        status: 404,
      });
    }

    /* ---------------- BOOKING + ASSIGNMENT ---------------- */
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        payment: true,
        bookingPartners: {
          where: {
            partnerId: partner.id,
          },
        },
        customer: { include: { user: true } },
        city: true,
      },
    });

    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    const assignment = booking.bookingPartners[0];

    if (!assignment) {
      return sendResponse({
        success: false,
        message: "This booking is not assigned to you",
        status: 403,
      });
    }

    /* ---------------- SERVICE CATEGORY ---------------- */
    const serviceCategory = assignment.category as ServiceCategory;

    if (!serviceCategory || !booking.billBreakdown) {
      return sendResponse({
        success: false,
        message: "Service category or bill breakdown missing",
        status: 400,
      });
    }

    /* ---------------- SERVICE AMOUNT ONLY ---------------- */
    let serviceAmount = 0;

    switch (serviceCategory) {
      case "CHEF":
        serviceAmount = booking.billBreakdown.chefCharge;
        break;
      case "WAITER":
        serviceAmount = booking.billBreakdown.waiterCharge;
        break;
      case "BARTENDER":
        serviceAmount = booking.billBreakdown.bartenderCharge;
        break;
      case "CLEANER":
        serviceAmount = booking.billBreakdown.cleanerCharge;
        break;
      case "COOK":
        serviceAmount = booking.billBreakdown.cookCharge;
        break;
      default:
        serviceAmount = 0;
    }

    /* ---------------- COMMISSION ---------------- */
    const commission = calculatePartnerServiceCommission(serviceAmount);

    // Use admin manual override if set, else auto-calculated
    const finalPartnerAmount =
      (assignment as any).manualSettleAmount !== null &&
      (assignment as any).manualSettleAmount !== undefined
        ? (assignment as any).manualSettleAmount
        : commission.partnerAmount;

    const res = {
      ...booking,
      serviceCategory,
      serviceAmount,
      commissionBaseAmount: serviceAmount,
      partnerServiceCharge: {
        percentage: commission.partnerPercent,
        amount: finalPartnerAmount,
        isManualOverride:
          (assignment as any).manualSettleAmount !== null &&
          (assignment as any).manualSettleAmount !== undefined,
      },
      platformServiceCharge: {
        percentage: commission.platformPercent,
        amount: commission.platformAmount,
      },
    };

    /* ---------------- RESPONSE ---------------- */
    return sendResponse({
      success: true,
      message: "Booking details fetched successfully",
      data: res,
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "PARTNER_BOOKING_DETAILS");
  }
}
