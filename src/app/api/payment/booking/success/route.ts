import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { PaymentPurpose, PaymentStatus } from "@prisma/client";

export const runtime = "nodejs";

export async function GET(req: Request) {
  try {
    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    /* ---------------- QUERY PARAM ---------------- */
    const { searchParams } = new URL(req.url);
    const bookingId = searchParams.get("bookingId");

    if (!bookingId) {
      return sendResponse({
        success: false,
        message: "Booking ID is required",
        status: 400,
      });
    }

    /* ---------------- FETCH BOOKING ---------------- */
    // billBreakdown and bookingItems are composite types and cannot be included.
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: true,
        payment: true,
      },
    });

    if (!booking || !booking.billBreakdown) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    /* ---------------- OWNERSHIP CHECK ---------------- */
    if (booking.customer.userId !== user.id) {
      return sendResponse({
        success: false,
        message: "Forbidden",
        status: 403,
      });
    }

    /* ---------------- PAYMENT CHECK ---------------- */
    const bookingPayment = booking.payment.find(
      (p) =>
        p.purpose === PaymentPurpose.BOOKING &&
        p.status === PaymentStatus.COMPLETED
    );

    if (!bookingPayment) {
      return sendResponse({
        success: false,
        message: "Payment not completed",
        data: { paymentSuccess: false },
        status: 400,
      });
    }

    /* ---------------- FETCH MENU ITEMS MANUALLY ---------------- */
    const menuItemIds = booking.bookingItems.map((item) => item.menuItemId);
    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: menuItemIds } },
      select: {
        id: true,
        name: true,
        price: true,
        isVeg: true,
      },
    });
    const menuItemsMap = new Map(menuItems.map((m) => [m.id, m]));

    /* ---------------- SUCCESS ---------------- */
    return sendResponse({
      success: true,
      message: "Payment successful",
      data: {
        paymentSuccess: true,

        booking: {
          id: booking.id,
          status: booking.status,
          bookingDate: booking.bookingDate,
          startTime: booking.startTime,
          endTime: booking.endTime,
          guestCount: booking.guestCount,
          totalAmount: booking.totalAmount,

          billBreakdown: booking.billBreakdown,
        },

        payment: {
          id: bookingPayment.id,
          status: bookingPayment.status,
          amount: bookingPayment.amount,
          razorpayOrderId: bookingPayment.razorpayOrderId,
          razorpayPaymentId: bookingPayment.razorpayPaymentId,
          createdAt: bookingPayment.createdAt,
        },

        menuItems: booking.bookingItems.map((item) => {
          const detail = menuItemsMap.get(item.menuItemId);
          return {
            menuItemId: item.menuItemId,
            name: detail?.name ?? "Unknown",
            price: detail?.price ?? 0,
            isVeg: detail?.isVeg ?? false,
            quantity: item.quantity,
            total: (detail?.price ?? 0) * item.quantity,
          };
        }),
      },
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "Payment Success Route");
  }
}
