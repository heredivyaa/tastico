import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus, PaymentStatus } from "@/generated/prisma/enums";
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
      throw new Error("Razorpay secret missing");
    }

    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (generatedSignature !== razorpaySignature) {
      return NextResponse.json(
        { success: false, message: "Invalid signature" },
        { status: 400 }
      );
    }

    // ---------------- FIND PAYMENT ----------------
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId },
      include: { booking: true },
    });

    if (!payment || !payment.bookingId) {
      return NextResponse.json(
        { success: false, message: "Payment record not found" },
        { status: 404 }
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

    //here i have to send mail and notification to admin

    return NextResponse.json({
      success: true,
      message: "Booking payment verified successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Verify Booking Payment Route");
  }
}
