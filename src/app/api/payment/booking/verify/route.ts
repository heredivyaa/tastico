import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import {
  BookingStatus,
  PaymentStatus,
  PaymentPurpose,
} from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- BODY ----------------
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = await req.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json(
        { success: false, message: "Missing payment fields" },
        { status: 400 }
      );
    }

    // ---------------- VERIFY SIGNATURE ----------------
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      throw new Error("Razorpay secret not configured");
    }

    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (generatedSignature !== razorpaySignature) {
      return NextResponse.json(
        { success: false, message: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // ---------------- FETCH PAYMENT ----------------
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId },
    });

    if (!payment) {
      return NextResponse.json(
        { success: false, message: "Payment record not found" },
        { status: 404 }
      );
    }

    // ---------------- PURPOSE CHECK ----------------
    if (payment.purpose !== PaymentPurpose.BOOKING) {
      return NextResponse.json(
        { success: false, message: "Invalid payment purpose" },
        { status: 400 }
      );
    }

    // ---------------- BOOKING ID GUARD ----------------
    if (!payment.bookingId) {
      return NextResponse.json(
        { success: false, message: "Booking ID missing in payment" },
        { status: 400 }
      );
    }

    // ---------------- ALREADY VERIFIED ----------------
    if (payment.status === PaymentStatus.COMPLETED) {
      return NextResponse.json({
        success: true,
        message: "Payment already verified",
      });
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.payment.update({
        where: { id: payment.id },
        data: {
          razorpayPaymentId,
          status: PaymentStatus.COMPLETED,
        },
      }),

      prisma.booking.update({
        where: { id: payment.bookingId },
        data: {
          status: BookingStatus.PENDING_ASSIGNMENT,
        },
      }),

      prisma.bookingStatusHistory.create({
        data: {
          bookingId: payment.bookingId,
          status: BookingStatus.PENDING_ASSIGNMENT,
        },
      }),
    ]);

    // 🔔 (optional) notify admin here
    // await sendAdminNotification(...)
    // await sendAdminEmail(...)

    return NextResponse.json({
      success: true,
      message: "Booking payment verified successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Verify Booking Payment Route");
  }
}
