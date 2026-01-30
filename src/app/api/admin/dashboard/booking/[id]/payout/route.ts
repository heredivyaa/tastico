import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { createPartnerPayout } from "@/app/utils/helpers/payoutHelper";
import { sendResponse } from "@/app/utils/sendResponse";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { NextRequest } from "next/server";
import documents from "razorpay/dist/types/documents";

/* =====================================
   GET: Fetch payout details
===================================== */
export async function GET(
    req: NextRequest,
    context: any,
) {
    try {
        const admin = await getUserFromToken();
        if (!admin || admin.role !== "ADMIN") {
            return sendResponse({
                message: "Unauthorized",
                success: false,
                status: 401,
            });
        }

        const { id: bookingId } = await context.params;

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
            billBreakdown: booking.billBreakdown,
            bookingId: booking.id,
            totalAmount: booking.totalAmount,
            partners: booking.bookingPartners.map((bp) => ({
                partnerId: bp.partnerId,
                name: bp.partner.user.name,
                serviceCategory: bp.category,
                documents: bp.partner.documents,
            })),
            settlement: booking.partnerSettlement,
        }

        return sendResponse({
            success: true,
            status: 200,
            data: data,
            message: "Payout details fetched successfully",
        });
    } catch (error) {
        return handlePrismaError(error, "Payout Details Route");
    }
}



/* =====================================
   POST: Initiate payout
===================================== */
export async function POST(
    req: NextRequest,
    context: any
) {
    try {
        /* ================================
           AUTH
        ================================= */
        const admin:any = await getUserFromToken();
       
        const isadmin = await isAdmin();
        if (!isadmin) {
            return sendResponse({
                success: false,
                message: "Access denied. Admins only.",
                status: 403,
            });
        }

        const { id: bookingId } = await context.params;
        const { partnerId } = await req.json();

        if (!partnerId) {
            return sendResponse({
                message: "Partner ID is required",
                success: false,
                status: 400,
            });
        }

        /* ================================
           FETCH BOOKING + PARTNER
        ================================= */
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
                message: "Invalid booking",
                success: false,
                status: 404,
            });
        }

        const bookingPartner = booking.bookingPartners[0];
        if (!bookingPartner) {
            return sendResponse({
                message: "Partner not assigned to booking",
                success: false,
                status: 400,
            });
        }

        const documents = bookingPartner.partner.documents;
        if (!documents?.upiId) {
            return sendResponse({
                message: "Partner UPI ID not found",
                success: false,
                status: 400,
            });
        }

        /* ================================
           CALCULATE PAYOUT (80%)
        ================================= */
        const bd = booking.billBreakdown;
        let serviceCharge = 0;

        switch (bookingPartner.category) {
            case "CHEF":
                serviceCharge = bd.chefCharge;
                break;
            case "BARTENDER":
                serviceCharge = bd.bartenderCharge;
                break;
            case "COOK":
                serviceCharge = bd.cookCharge;
                break;
            case "WAITER":
                serviceCharge = bd.waiterCharge;
                break;
            case "CLEANER":
                serviceCharge = bd.cleanerCharge;
                break;
        }

        if (serviceCharge <= 0) {
            return sendResponse({
                message: "No payable amount for this partner",
                success: false,
                status: 400,
            });
        }

        const partnerPercentage = 80;
        const partnerAmount = Math.floor((serviceCharge * partnerPercentage) / 100);
        const platformAmount = serviceCharge - partnerAmount;

        /* ================================
           FIND / REUSE SETTLEMENT
        ================================= */
        let settlement = await prisma.partnerSettlement.findFirst({
            where: { bookingId, partnerId },
        });

        if (settlement) {
            if (settlement.status === "COMPLETED") {
                return sendResponse({
                    message: "Payout already completed for this partner",
                    success: false,
                    status: 400,
                });
            }

            if (settlement.status === "PROCESSING") {
                return sendResponse({
                    message: "Payout is already in processing",
                    success: false,
                    status: 400,
                });
            }

            // ✅ FAILED → retry by reusing record
            settlement = await prisma.partnerSettlement.update({
                where: { id: settlement.id },
                data: {
                    status: "PROCESSING",
                    processedByAdminId: admin.id,
                    processedAt: new Date(),
                },
            });
        } else {
            // ✅ First-time payout
            settlement = await prisma.partnerSettlement.create({
                data: {
                    bookingId,
                    partnerId,
                    bookingAmount: serviceCharge,
                    partnerPercentage,
                    partnerAmount,
                    platformAmount,
                    partnerUpiId: documents.upiId,
                    status: "PROCESSING",
                    processedByAdminId: admin.id,
                    processedAt: new Date(),
                },
            });
        }

        /* ================================
           RAZORPAY PAYOUT
        ================================= */
        const payoutResult = await createPartnerPayout(
            bookingPartner.partner.user.name, // partner name
            documents.upiId,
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
                message: payoutResult.message || "Payout failed via Razorpay",
                meta: payoutResult.raw,
                success: false,
                status: 500,
            });
        }

        /* ================================
           MARK COMPLETED
        ================================= */
        const updatedSettlement = await prisma.partnerSettlement.update({
            where: { id: settlement.id },
            data: {
                status: "COMPLETED",
                payoutReferenceId: payoutResult.payoutId,
            },
        });

        return sendResponse({
            message: "Payout successful",
            success: true,
            status: 200,
            data: updatedSettlement,
        });
    } catch (error) {
        return handlePrismaError(error, "Payout Processing Route");
    }
}

