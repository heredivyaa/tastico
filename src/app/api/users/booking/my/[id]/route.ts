import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(_req: Request, context: any) {
  try {
    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized access",
        status: 401,
      });
    }

    const { id } =await context.params;

    /* ---------------- FETCH BOOKING ---------------- */
    const booking = await prisma.booking.findFirst({
      where: {
        id,
        customer: { userId: user.id },
      },
      include: {
        /* MENU ITEMS */
        bookingItems: {
          include: {
            menuItem: {
              select: {
                id: true,
                name: true,
                price: true,
                isVeg: true,
                image: true,
              },
            },
          },
        },

        /* EVENT */
        eventType: true,

        /* PARTNERS */
        bookingPartners: {
          include: {
            partner: {
              select: {
                id: true,
                yearsOfExperience: true,
                serviceCategories: true,
                user: {
                  select: {
                    name: true,
                    phone: true,
                  },
                },
              },
            },
          },
        },

        /* PAYMENT */
        payment: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            purpose: true,
            amount: true,
            status: true,
            razorpayOrderId: true,
            razorpayPaymentId: true,
            createdAt: true,
          },
        },

        /* STATUS */
        statusHistory: {
          orderBy: { changedAt: "desc" },
        },

        /* OTP */
        bookingOtp: true,

        /* BILL */
        billBreakdown: true,

        /* USER REVIEWS */
        ratings: {
          where: {
            customer: { userId: user.id },
          },
          include: {
            review: true,
          },
        },
      },
    });

    /* ---------------- NOT FOUND ---------------- */
    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    /* ---------------- RESPONSE SHAPING ---------------- */
    const responseData = {
      id: booking.id,
      status: booking.status,
      bookingDate: booking.bookingDate,
      startTime: booking.startTime,
      endTime: booking.endTime,
      guestCount: booking.guestCount,
      totalAmount: booking.totalAmount,

      serviceCategory: booking.serviceCategory,
      eventType: booking.eventType,
      billBreakdown: booking.billBreakdown,

      /* MENU */
      menuItems: booking.bookingItems.map((item) => ({
        menuItemId: item.menuItem.id,
        name: item.menuItem.name,
        price: item.menuItem.price,
        isVeg: item.menuItem.isVeg,
        quantity: item.quantity,
        total: item.menuItem.price * item.quantity,
      })),

      /* PARTNERS */
      assignedPartners: booking.bookingPartners.map((bp) => ({
        partnerId: bp.partner.id,
        name: bp.partner.user.name,
        phone: bp.partner.user.phone,
        serviceCategories: bp.partner.serviceCategories,
        experience: bp.partner.yearsOfExperience,
      })),

      /* PAYMENT */
      payments: booking.payment,

      /* STATUS HISTORY */
      statusHistory: booking.statusHistory,

      /* OTP */
      bookingOtp: booking.bookingOtp,

      /* REVIEWS */
      reviews: booking.ratings.map((r) => ({
        ratingId: r.id,
        rating: r.rating,
        reviewText: r.review?.reviewText ?? null,
        partnerId: r.partnerId,
        staffId: r.staffId,
        menuItemId: r.menuItemId,
        createdAt: r.createdAt,
      })),
    };

    /* ---------------- SUCCESS ---------------- */
    return sendResponse({
      success: true,
      message: "Booking fetched successfully",
      data: responseData,
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "Get My Booking Details Route");
  }
}
