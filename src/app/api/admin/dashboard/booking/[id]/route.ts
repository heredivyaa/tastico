import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { send } from "process";

export async function GET(_req: Request, context: any) {
  try {
    const { id } = await context.params;

    // ----------------------------
    // AUTH (ADMIN ONLY)
    // ----------------------------
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return sendResponse(
        {
          message: "Unauthorized",
          success: false,
          data: {},
          status: 401,
        },
      );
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

        // ✅ ADD REVIEWS & RATINGS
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
      return sendResponse(
        {
          message: "Booking not found",
          success: false,
          data: {},
        }
      );
    }

    // ----------------------------
    // RESPONSE SHAPING (CLEAN)
    // ----------------------------
    const responseData = {
      ...booking,

      reviews: booking.ratings.map((r) => ({
        ratingId: r.id,
        rating: r.rating,
        reviewText: r.review?.reviewText || null,
        createdAt: r.createdAt,

        // who gave review
        customer: r.customer
          ? {
            id: r.customer.user.id,
            name: r.customer.user.name,
          }
          : null,

        // target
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
      message: 'Featched booking details successfully',
      data: responseData,
    });
  } catch (err) {
    return handlePrismaError(err);
  }
}
