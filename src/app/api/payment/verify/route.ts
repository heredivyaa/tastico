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
        {
          success: false,
          message: "Unauthorized",
          data: {},
        },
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
        {
          success: false,
          message: "Missing payment fields",
          data: {},
        },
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
        {
          success: false,
          message: "Invalid payment signature",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- FIND PAYMENT ----------------
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId },
      include: {
        partnerReg: true,
      },
    });

    if (!payment) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment record not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- ALREADY VERIFIED ----------------
    if (payment.status === "COMPLETED") {
      return NextResponse.json(
        {
          success: true,
          message: "Payment already verified",
          data: {},
        },
        { status: 200 }
      );
    }

    // ---------------- UPDATE PAYMENT ----------------
    await prisma.$transaction([
      prisma.payment.update({
        where: { id: payment.id },
        data: {
          razorpayPaymentId,
          status: "COMPLETED",
        },
      }),

      prisma.partnerRegistration.update({
        where: { id: payment.partnerRegId! },
        data: {
          isPartnerApproved: false, // Admin approval pending
        },
      }),
    ]);

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Payment verified successfully",
        data: {},
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Verify Partner Payment Route");
  }
}
