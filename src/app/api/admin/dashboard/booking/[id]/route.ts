import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { calculatePartnerServiceCommission } from "@/app/utils/helpers/calculatePartnerServiceCommission";
import { isAdmin } from "@/lib/isAdmin";

export async function GET(_req: Request, context: any) {
  try {
    const { id } = await context.params;

    // ----------------------------
    // AUTH (ADMIN ONLY)
    // ----------------------------
    const admin = await isAdmin();
        if (!admin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
        }

    // ----------------------------
    // FETCH BOOKING
    // ----------------------------
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        city: true,
        eventType: true,
        payment: true,
        bookingOtp: true,
        billBreakdown: true,

        bookingItems: {
          include: {
            menuItem: {
              include: {
                image: true,
              },
            },
          },
        },

        bookingPartners: {
          include: {
            partner: {
              include: {
                user: true,
              },
            },
          },
        },

        customer: {
          include: {
            user: true,
            address: true,
          },
        },

        statusHistory: {
          orderBy: {
            changedAt: "desc",
          },
        },

        ratings: {
          include: {
            review: true,
            customer: {
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
            partner: {
              include: {
                user: {
                  select: {
                    name: true,
                  },
                },
              },
            },
            staff: true,
            menuItem: true,
          },
        },
      },
    });

    // ----------------------------
    // NOT FOUND
    // ----------------------------
    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        data: {},
      });
    }

    // ----------------------------
    // COMMISSION CALCULATION
    // (BOOKING payments only)
    // ----------------------------
    const commissionBaseAmount = booking.payment
      .filter(
        (p) => p.purpose === "BOOKING" && p.status === "COMPLETED"
      )
      .reduce((sum, p) => sum + p.amount, 0);

    const commission = calculatePartnerServiceCommission(
      commissionBaseAmount
    );

    // ----------------------------
    // RESPONSE SHAPING
    // ----------------------------
    const responseData = {
      ...booking,

      commission: {
        baseAmount: commissionBaseAmount, 
        partner: {
          percentage: commission.partnerPercent,
          amount: commission.partnerAmount,
        },
        platform: {
          percentage: commission.platformPercent,
          amount: commission.platformAmount,
        },
      },

      reviews: booking.ratings.map((r) => ({
        ratingId: r.id,
        rating: r.rating,
        reviewText: r.review?.reviewText || null,
        createdAt: r.createdAt,

        customer: r.customer
          ? {
              id: r.customer.user.id,
              name: r.customer.user.name,
            }
          : null,

        partner: r.partner
          ? {
              id: r.partner.id,
              name: r.partner.user.name,
            }
          : null,

        staffId: r.staffId,
        menuItemId: r.menuItemId,
      })),
    };

    return sendResponse({
      success: true,
      message: "Fetched booking details successfully",
      data: responseData,
    });
  } catch (err) {
    return handlePrismaError(err,'Booking Details Fetch Route Error');
  }
}
