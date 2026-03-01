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
    // FETCH MENU ITEMS MANUALLY
    // (since bookingItems is composite)
    // ----------------------------
    const menuItemIds = booking.bookingItems?.map(item => item.menuItemId) || [];
    const menuItems = menuItemIds.length > 0
      ? await prisma.menuItem.findMany({
        where: { id: { in: menuItemIds } },
        include: { image: true }
      })
      : [];

    // ----------------------------
    // RESPONSE SHAPING
    // ----------------------------
    const responseData = {
      ...booking,
      bookingItems: booking.bookingItems?.map(item => ({
        ...item,
        menuItem: menuItems.find(mi => mi.id === item.menuItemId)
      })) || [],

      statusHistory: [...(booking.statusHistory || [])].sort((a, b) =>
        new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime()
      ),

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
    return handlePrismaError(err, 'Booking Details Fetch Route Error');
  }
}
