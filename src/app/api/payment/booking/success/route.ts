import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { PaymentPurpose } from "@/generated/prisma/enums";

export const runtime = "nodejs";

export async function GET(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        meta: { code: "UNAUTHORIZED" },
        status: 401,
      });
    }

    // ---------------- QUERY PARAM ----------------
    const { searchParams } = new URL(req.url);
    const bookingId = searchParams.get("bookingId");

    if (!bookingId) {
      return sendResponse({
        success: false,
        message: "Booking ID is required",
        meta: { code: "BOOKING_ID_REQUIRED" },
        status: 400,
      });
    }

    // ---------------- FETCH BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: true,
        bookingItems: {
          include: {
            menuItem: true,
          },
        },
        payment: true, // 👈 ARRAY
      },
    });

    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        meta: { code: "BOOKING_NOT_FOUND" },
        status: 404,
      });
    }

    // ---------------- OWNERSHIP CHECK ----------------
    if (booking.customer.userId !== user.id) {
      return sendResponse({
        success: false,
        message: "Forbidden",
        meta: { code: "FORBIDDEN" },
        status: 403,
      });
    }

    // ---------------- PAYMENT CHECK (FIXED) ----------------
    const bookingPayment = booking.payment.find(
      (p) => p.purpose === PaymentPurpose.BOOKING
    );

    if (!bookingPayment || bookingPayment.status !== "COMPLETED") {
      return sendResponse({
        success: false,
        message: "Payment not completed",
        meta: { code: "PAYMENT_NOT_COMPLETED" },
        data: { paymentSuccess: false },
        status: 400,
      });
    }

    // ---------------- SUCCESS ----------------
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

        menuItems: booking.bookingItems.map((item) => ({
          menuItemId: item.menuItemId,
          name: item.menuItem.name,
          price: item.menuItem.price,
          isVeg: item.menuItem.isVeg,
          quantity: item.quantity,
          total: item.menuItem.price * item.quantity,
        })),
      },
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "Payment Success Route");
  }
}
