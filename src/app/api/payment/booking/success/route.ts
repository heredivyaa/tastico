import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export const runtime = "nodejs";

export async function GET(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- QUERY PARAM ----------------
    const { searchParams } = new URL(req.url);
    const bookingId = searchParams.get("bookingId");

    if (!bookingId) {
      return NextResponse.json(
        { success: false, message: "Booking ID is required" },
        { status: 400 }
      );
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
        payment: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    // ---------------- OWNERSHIP CHECK ----------------
    if (booking.customer.userId !== user.id) {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 }
      );
    }

    // ---------------- PAYMENT CHECK ----------------
    if (!booking.payment || booking.payment.status !== "COMPLETED") {
      return NextResponse.json(
        {
          success: false,
          paymentSuccess: false,
          message: "Payment not completed",
        },
        { status: 400 }
      );
    }
    
    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        paymentSuccess: true, // ✅ EXPLICIT FLAG
        message: "Payment successful",
        data: {
          booking: {
            id: booking.id,
            status: booking.status,
            bookingDate: booking.bookingDate,
            startTime: booking.startTime,
            endTime: booking.endTime,
            totalAmount: booking.totalAmount,
            guestCount:booking.guestCount,
          },

          payment: {
            id: booking.payment.id,
            status: booking.payment.status,
            amount: booking.payment.amount,
            razorpayOrderId: booking.payment.razorpayOrderId,
            razorpayPaymentId: booking.payment.razorpayPaymentId,
            createdAt: booking.payment.createdAt,
          },

          items: booking.bookingItems.map((item) => ({
            menuItemId: item.menuItemId,
            name: item.menuItem.name,
            price: item.menuItem.price,
            isVeg:item.menuItem.isVeg,
            quantity: item.quantity,
            total: item.menuItem.price * item.quantity,
          })),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Payment Success Route");
  }
}
