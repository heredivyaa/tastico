import { getUserFromToken } from "@/lib/getUserFromToken";
import { createPartnerPayout } from "@/app/utils/helpers/payoutHelper";
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getServiceChargeByCategory } from "@/app/utils/payout/serviceCharge";
import { calculatePartnerPayout } from "@/app/utils/payout/payoutCalculator";


/* ================= UPI VALIDATION ================= */
function isValidUpi(vpa: string) {
  const upiRegex = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/;
  return upiRegex.test(vpa);
}

export async function GET(req: NextRequest, context: any) {
  try {
    const isadmin = await isAdmin();
    if (!isadmin) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const { id: bookingId } =await context.params;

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
        success: false,
        message: "Booking not found",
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
          booking.partnerSettlement?.partnerId === bp.partnerId
            ? booking.partnerSettlement
            : null,
      })),
    };

    return sendResponse({
      success: true,
      status: 200,
      data,
      message: "Payout details fetched",
    });
  } catch (error) {
    return handlePrismaError(error, "GET Payout");
  }
}

// Payout

export async function POST(req: NextRequest, context: any) {
  try {
    const admin: any = await getUserFromToken();
    const isadmin = await isAdmin();

    if (!isadmin) {
      return sendResponse({
        success: false,
        message: "Admins only",
        status: 403,
      });
    }

    const { id: bookingId } =await context.params;
    const { partnerId, payoutAmount, upiId } = await req.json();

    if (!partnerId) {
      return sendResponse({
        success: false,
        message: "Partner ID required",
        status: 400,
      });
    }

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
        message: "Partner not assigned",
        status: 400,
      });
    }

    const finalUpiId =
      upiId?.trim().toLowerCase() ||
      bookingPartner.partner.documents?.upiId?.trim().toLowerCase();

    if (!finalUpiId || !isValidUpi(finalUpiId)) {
      return sendResponse({
        success: false,
        message: "Invalid UPI ID",
        status: 400,
      });
    }

    const serviceCharge = getServiceChargeByCategory(
      booking.billBreakdown,
      bookingPartner.category
    );

    if (serviceCharge <= 0) {
      return sendResponse({
        success: false,
        message: "No payable amount",
        status: 400,
      });
    }

    /* ================= PAYOUT CALC ================= */

    const {partnerAmount,partnerPercentage,platformAmount,} = calculatePartnerPayout({
      serviceCharge,
      totalBookingAmount: booking.totalAmount,
      manualPayoutAmount: payoutAmount,
    });


    let settlement = await prisma.partnerSettlement.findFirst({
      where: { bookingId, partnerId },
    });

    if (settlement?.status === "COMPLETED") {
      return sendResponse({
        success: false,
        message: "Payout already completed",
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
      }
    );

    if (!payoutResult.success) {
      await prisma.partnerSettlement.update({
        where: { id: settlement.id },
        data: { status: "FAILED" },
      });

      return sendResponse({
        success: false,
        message: payoutResult.message || "Payout failed",
        status: 500,
      });
    }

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
    });
  } catch (error) {
    return handlePrismaError(error, "POST Payout");
  }
}
