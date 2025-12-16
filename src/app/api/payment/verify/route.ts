import { NextResponse } from "next/server";
import crypto from "crypto";

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = await req.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json(
        { error: "Missing payment fields" },
        { status: 400 }
      );
    }

    // =====================================
    // VERIFY SIGNATURE
    // =====================================
    const secret = process.env.RAZORPAY_KEY_SECRET!;
    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (generatedSignature !== razorpaySignature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // =====================================
    // FIND PAYMENT
    // =====================================
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId },
      include: {
        partnerReg: true,
      },
    });

    if (!payment) {
      return NextResponse.json(
        { error: "Payment record not found" },
        { status: 404 }
      );
    }

    if (payment.status === "COMPLETED") {
      return NextResponse.json({
        success: true,
        message: "Payment already verified",
      });
    }

    // =====================================
    // UPDATE PAYMENT + REGISTRATION
    // =====================================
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
          isPartnerApproved: false, // admin will approve later
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully",
    });

  } catch (error) {
    return handlePrismaError(error, "Verify Partner Payment Route");
  }
}
