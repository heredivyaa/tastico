import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import razorpay from "@/app/utils/razorpay";
import { PaymentPurpose } from "@prisma/client";
import { getPartnerPercentage } from "@/app/utils/payout/getPartnerPercentage";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
          data: {},
        },
        { status: 401 }
      );
    }

    const { bookingId, paymentType } = await req.json();

    if (!bookingId) {
      return NextResponse.json(
        {
          success: false,
          message: "Booking ID is required",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- FETCH BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          message: "Booking not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // 🔐 Ownership check
    if (booking.customer.userId !== user.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Forbidden",
          data: {},
        },
        { status: 403 }
      );
    }

    // ---------------- AMOUNT (SERVER CONTROLLED) ----------------
    let amount = booking.totalAmount;

    // Advance payment check
    if (paymentType === "ADVANCE" && 
        (booking.serviceCategory.includes("CHEF") || 
         booking.serviceCategory.includes("COOK") || 
         booking.serviceCategory.includes("BARTENDER"))) {
        
        const partnerPercent = getPartnerPercentage(booking.totalAmount);
        const advancePercent = 100 - partnerPercent;
        amount = Math.ceil((booking.totalAmount * advancePercent) / 100);
    }

    if (!amount || amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid booking amount",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- CHECK EXISTING PAYMENT ----------------
    let payment = await prisma.payment.findFirst({
      where: { bookingId },
    });

    if (payment?.status === "COMPLETED") {
      return NextResponse.json(
        {
          success: false,
          message: "Payment already completed",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- CREATE RAZORPAY ORDER ----------------
    const order = await razorpay.orders.create({
      amount: amount * 100, // paise
      currency: "INR",
      receipt: `booking_${booking.id.slice(0, 12)}`,
      notes: {
        bookingId: booking.id,
        userId: user.id,
        type: "BOOKING",
      },
    });

    // ---------------- UPSERT PAYMENT ----------------
    if (!payment) {
      payment = await prisma.payment.create({
        data: {
          bookingId: booking.id,
          purpose: PaymentPurpose.BOOKING,
          razorpayOrderId: order.id,
          amount,
          status: "PENDING",
        },
      });
    } else {
      payment = await prisma.payment.update({
        where: { id: payment.id },
        data: {
          razorpayOrderId: order.id,
          status: "PENDING",
        },
      });
    }

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Booking payment order created",
        data: {
          orderId: order.id,
          amount: order.amount, // paise
          currency: "INR",
          razorpayKey: process.env.RAZORPAY_KEY_ID,
          paymentDbId: payment.id,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Initiate Booking Payment Route");
  }
}
