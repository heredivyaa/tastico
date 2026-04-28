import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import {
  BookingStatus,
  PaymentStatus,
  PaymentPurpose,
} from "@prisma/client";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { transporter } from "@/app/utils/mailer";
import { getBookingConfirmationEmail } from "@/app/utils/emailTemplates";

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
    // MongoDB/Prisma: Update embedded statusHistory via parent Booking model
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
          statusHistory: {
            push: { status: BookingStatus.PENDING_ASSIGNMENT }
          }
        },
      }),
    ]);

    // Send Confirmation Email to User
    try {
      const fullBooking = await prisma.booking.findUnique({
        where: { id: payment.bookingId },
      });
      if (fullBooking && user.email) {
        const emailHtml = getBookingConfirmationEmail(fullBooking, user);
        await transporter.sendMail({
          from: `"Tastico" <${process.env.EMAIL_USER}>`,
          //change
          to: process.env.ADMIN_EMAIL,
          // to: user.email,
          subject: `Booking Confirmed! - #${fullBooking.id.slice(-6).toUpperCase()}`,
          html: emailHtml,
        });
        console.log(`Verification confirmation email sent to ${user.email}`);
      }
    } catch (emailError) {
      console.error("Failed to send verification confirmation email:", emailError);
    }

    // 🔔 (optional) notify admin here

    return NextResponse.json({
      success: true,
      message: "Booking payment verified successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Verify Booking Payment Route");
  }
}
