// src/app/api/bookings/user/my/[id]/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(
  _req: Request,
  context: any
) {
  try {
    // ----------------------------
    // AUTH
    // ----------------------------
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized access",
        meta: { code: "UNAUTHORIZED" },
        status: 401,
      });
    }

    const { id } =await context.params;

    // ----------------------------
    // FETCH BOOKING
    // ----------------------------
    const booking = await prisma.booking.findFirst({
      where: {
        id,
        customer: {
          userId: user.id,
        },
      },
      include: {
        // ✅ MENU SELECTED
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

        eventType:true,

        // ✅ PARTNER ASSIGNMENT (IF ANY)
        bookingPartners: {
          include: {
            partner: {
              select: {
                id: true,
                user: {
                  select: {
                    name: true,
                    phone: true,
                  },
                },
                serviceCategories: true,
                yearsOfExperience: true,
              },
            },
          },
        },

        payment: true,
        statusHistory: true,
        bookingOtp: true,
      },
    });

    // ----------------------------
    // NOT FOUND
    // ----------------------------
    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        meta: { code: "BOOKING_NOT_FOUND" },
        status: 404,
      });
    }

    // ----------------------------
    // RESPONSE SHAPING (IMPORTANT)
    // ----------------------------
    const responseData = {
      ...booking,

      // ✅ PARTNER TYPE (WHAT USER BOOKED)
      partnerType: booking.serviceCategory,

      // ✅ MENU SUMMARY (CLEAN)
      selectedMenus: booking.bookingItems.map((item) => ({
        menuItemId: item.menuItem.id,
        name: item.menuItem.name,
        price: item.menuItem.price,
        isVeg: item.menuItem.isVeg,
        quantity: item.quantity,
      })),

      // ✅ ASSIGNED PARTNERS (IF ASSIGNED)
      assignedPartners: booking.bookingPartners.map((bp) => ({
        partnerId: bp.partner.id,
        name: bp.partner.user.name,
        phone: bp.partner.user.phone,
        serviceCategories: bp.partner.serviceCategories,
        experience: bp.partner.yearsOfExperience,
      })),
    };

    // ----------------------------
    // SUCCESS
    // ----------------------------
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
