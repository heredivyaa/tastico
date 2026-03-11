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

    const { id } = await context.params;

    /* ---------------- FETCH BOOKING ---------------- */
    // Composite types (bookingItems, statusHistory, bookingOtp, billBreakdown) are automatically included in MongoDB.
    // They are NOT allowed in the 'include' block.
    const booking = await prisma.booking.findFirst({
      where: {
        id,
        customer: { userId: user.id },
      },
      include: {
        eventType: true,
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

    /* ---------------- FETCH MENU ITEMS MANUALLY ---------------- */
    // Since bookingItems is a composite array with manual relations, we fetch the details separately.
    const menuItemIds = booking.bookingItems.map((item) => item.menuItemId);
    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: menuItemIds } },
      select: {
        id: true,
        name: true,
        price: true,
        isVeg: true,
        image: true,
      },
    });

    const menuItemsMap = new Map(menuItems.map((m) => [m.id, m]));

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
      menuItems: booking.bookingItems.map((item) => {
        const detail = menuItemsMap.get(item.menuItemId);
        return {
          menuItemId: item.menuItemId,
          name: detail?.name ?? "Unknown",
          price: detail?.price ?? 0,
          isVeg: detail?.isVeg ?? false,
          image: detail?.image ?? null,
          quantity: item.quantity,
          total: (detail?.price ?? 0) * item.quantity,
        };
      }),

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

export async function PATCH(_req: Request, context: any) {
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

    const { id } = await context.params;

    /* ---------------- FETCH BOOKING ---------------- */
    const booking = await prisma.booking.findFirst({
      where: {
        id,
        customer: { userId: user.id },
      },
    });

    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    /* ---------------- VALIDATE STATUS ---------------- */
    const restrictStatuses: any[] = [
      "COMPLETED",
      "CANCELLED",
      "IN_PROGRESS",
      "REACHED",
    ];

    if (restrictStatuses.includes(booking.status)) {
      return sendResponse({
        success: false,
        message: `Booking cannot be cancelled because it is already ${booking.status.replace(
          "_",
          " "
        )}`,
        status: 400,
      });
    }

    /* ---------------- UPDATE BOOKING ---------------- */
    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: {
        status: "CANCELLED",
        statusHistory: {
          push: {
            status: "CANCELLED",
            changedAt: new Date(),
          },
        },
      },
    });

    return sendResponse({
      success: true,
      message: "Booking cancelled successfully",
      data: { status: updatedBooking.status },
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "Cancel My Booking Route");
  }
}
