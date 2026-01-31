import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { createPartnerPayout } from "@/app/utils/helpers/payoutHelper";
import { sendResponse } from "@/app/utils/sendResponse";
import { ServiceCategory } from "@/generated/prisma/enums";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { NextRequest } from "next/server";




function getServiceCharge(
  bill: any,
  category: ServiceCategory | null
) {
  if (!category) return 0;

  switch (category) {
    case "CHEF":
      return bill.chefCharge;
    case "BARTENDER":
      return bill.bartenderCharge;
    case "COOK":
      return bill.cookCharge;
    case "WAITER":
      return bill.waiterCharge;
    case "CLEANER":
      return bill.cleanerCharge;
    default:
      return 0;
  }
}


function calculatePayout(
  serviceCharge: number,
  payoutPercentage?: number,
  payoutAmount?: number
) {
  let partnerAmount = 0;
  let partnerPercentage = 80;

  if (payoutPercentage) {
    partnerPercentage = payoutPercentage;
    partnerAmount = Math.floor(
      (serviceCharge * payoutPercentage) / 100
    );
  } else if (payoutAmount) {
    partnerAmount = payoutAmount;
    partnerPercentage = Math.floor(
      (partnerAmount / serviceCharge) * 100
    );
  } else {
    partnerAmount = Math.floor((serviceCharge * 80) / 100);
  }

  return {
    partnerAmount,
    partnerPercentage,
    platformAmount: serviceCharge - partnerAmount,
  };
}


function isValidUpi(vpa: string) {
  const upiRegex = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/;
  return upiRegex.test(vpa);
}








/* =====================================
   GET: Fetch payout details
===================================== */
/* =====================================
   GET: Fetch payout details
===================================== */
export async function GET(req: NextRequest, context: any) {
  try {
    const isadmin = await isAdmin();
    if (!isadmin) {
      return sendResponse({
        message: "Unauthorized, Only Admin Can do this",
        success: false,
        status: 401,
      });
    }

    const { id: bookingId } =await context.params;

    if (!bookingId) {
      return sendResponse({
        success: false,
        message: "Booking ID missing",
        status: 400,
      });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: {
          include: {
            partner: {
              include: { user: true, documents: true },
            },
          },
        },
        billBreakdown: true,
        partnerSettlement: true,
      },
    });

    if (!booking) {
      return sendResponse({
        message: "Booking not found",
        success: false,
        status: 404,
      });
    }

    const data = {
      bookingId: booking.id,
      totalAmount: booking.totalAmount,
      billBreakdown: booking.billBreakdown,
      partners: booking.bookingPartners.map((bp) => ({
        partnerId: bp.partnerId,
        name: bp.partner.user.name,
        serviceCategory: bp.category,
        documents: bp.partner.documents,
        settlement:
          booking.partnerSettlement &&
          booking.partnerSettlement.partnerId === bp.partnerId
            ? booking.partnerSettlement
            : null,
      })),
    };

    return sendResponse({
      success: true,
      status: 200,
      data,
      message: "Payout details fetched successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Payout Details Route");
  }
}








/* =====================================
   POST: Initiate payout
===================================== */
export async function POST(req: NextRequest, context: any) {
  try {
    /* ================= AUTH ================= */
    const admin: any = await getUserFromToken();
    const isadmin = await isAdmin();

    if (!isadmin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }

    const { id: bookingId } =await context.params;

    if (!bookingId) {
      return sendResponse({
        success: false,
        message: "Booking ID missing in route",
        status: 400,
      });
    }

    const {
      partnerId,
      payoutPercentage,
      payoutAmount,
      upiId,
    } = await req.json();

    if (!partnerId) {
      return sendResponse({
        success: false,
        message: "Partner ID is required",
        status: 400,
      });
    }

    if (payoutPercentage && payoutAmount) {
      return sendResponse({
        success: false,
        message:
          "Provide either payoutPercentage or payoutAmount, not both",
        status: 400,
      });
    }

    /* ================= FETCH BOOKING ================= */
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        billBreakdown: true,
        bookingPartners: {
          where: { partnerId },
          include: {
            partner: {
              include: { documents: true, user: true },
            },
          },
        },
      },
    });

    if (!booking || !booking.billBreakdown) {
      return sendResponse({
        success: false,
        message: "Invalid booking",
        status: 404,
      });
    }

    const bookingPartner = booking.bookingPartners[0];
    if (!bookingPartner) {
      return sendResponse({
        success: false,
        message: "Partner not assigned to booking",
        status: 400,
      });
    }

    /* ================= FINAL UPI ================= */
    const documents = bookingPartner.partner.documents;
    const finalUpiId =
      upiId?.trim().toLowerCase() ||
      documents?.upiId?.trim().toLowerCase();

    if (!finalUpiId || !isValidUpi(finalUpiId)) {
      return sendResponse({
        success: false,
        message: "Invalid or missing UPI ID",
        status: 400,
      });
    }

    /* ================= SERVICE CHARGE ================= */

    if (!bookingPartner.category) {
      return sendResponse({
        success: false,
        message: "Partner category missing",
        status: 400,
      });
    }


    const serviceCharge = getServiceCharge(
      booking.billBreakdown,
      bookingPartner.category
    );

    if (serviceCharge <= 0) {
      return sendResponse({
        success: false,
        message: "No payable amount for this partner",
        status: 400,
      });
    }

    /* ================= PAYOUT CALC ================= */
    const {
      partnerAmount,
      partnerPercentage,
      platformAmount,
    } = calculatePayout(
      serviceCharge,
      payoutPercentage,
      payoutAmount
    );

    /* ================= SETTLEMENT ================= */
    let settlement = await prisma.partnerSettlement.findFirst({
      where: { bookingId, partnerId },
    });

    if (settlement?.status === "COMPLETED") {
      return sendResponse({
        success: false,
        message: "Payout already completed for this partner",
        status: 400,
      });
    }

    settlement = settlement
      ? await prisma.partnerSettlement.update({
        where: { id: settlement.id },
        data: {
          bookingAmount: serviceCharge,
          partnerPercentage,
          partnerAmount,
          platformAmount,
          partnerUpiId: finalUpiId,
          status: "PROCESSING",
          processedByAdminId: admin.id,
          processedAt: new Date(),
        },
      })
      : await prisma.partnerSettlement.create({
        data: {
          bookingId,
          partnerId,
          bookingAmount: serviceCharge,
          partnerPercentage,
          partnerAmount,
          platformAmount,
          partnerUpiId: finalUpiId,
          status: "PROCESSING",
          processedByAdminId: admin.id,
          processedAt: new Date(),
        },
      });

    /* ================= RAZORPAY ================= */
    const payoutResult = await createPartnerPayout(
      bookingPartner.partner.user.name,
      finalUpiId,
      partnerAmount,
      "INR",
      {
        bookingId,
        settlementId: settlement.id,
        partnerId,
        overriddenUpi: !!upiId,
      }
    );

    if (!payoutResult.success) {
      await prisma.partnerSettlement.update({
        where: { id: settlement.id },
        data: { status: "FAILED" },
      });

      return sendResponse({
        success: false,
        message:
          payoutResult.message || "Payout failed via Razorpay",
        meta: payoutResult.raw,
        status: 500,
      });
    }

    /* ================= COMPLETE ================= */
    const updatedSettlement =
      await prisma.partnerSettlement.update({
        where: { id: settlement.id },
        data: {
          status: "COMPLETED",
          payoutReferenceId: payoutResult.payoutId,
        },
      });

    return sendResponse({
      success: true,
      message: "Payout successful",
      status: 200,
      data: updatedSettlement,
    });
  } catch (error) {
    return handlePrismaError(error, "Payout Processing Route");
  }
}
