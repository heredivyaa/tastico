import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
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
    const secret = process.env.RAZORPAY_KEY_SECRET!;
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

    // ---------------- FIND PAYMENT (BY ORDER ID) ----------------
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId },
      include: {
        booking: true,
      },
    });

    if (!payment) {
      return NextResponse.json(
        { success: false, message: "Payment record not found" },
        { status: 404 }
      );
    }

    // ---------------- ALREADY COMPLETED ----------------
    if (payment.status === "COMPLETED") {
      return NextResponse.json(
        { success: true, message: "Payment already verified" },
        { status: 200 }
      );
    }

    // ---------------- UPDATE PAYMENT + BOOKING ----------------
    await prisma.$transaction([
      prisma.payment.update({
        where: { id: payment.id }, // ✅ FIXED
        data: {
          razorpayPaymentId,
          status: "COMPLETED",
        },
      }),

      prisma.booking.update({
        where: { id: payment.bookingId! },
        data: {
          status: "CONFIRMED",
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Booking payment verified successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Verify Booking Payment Route");
  }
}
