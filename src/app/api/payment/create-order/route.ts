// app/api/payment/create-order/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import razorpay from "@/app/utils/razorpay";
import { PaymentPurpose } from "@/generated/prisma/enums";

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

    const { type } = await req.json();

    if (type !== "PARTNER_REG") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid payment type",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- PARTNER PROFILE ----------------
    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: {
        documents: true,
        partnerRegistration: true,
      },
    });

    if (!profile || !profile.partnerRegistration) {
      return NextResponse.json(
        {
          success: false,
          message: "Partner profile not found",
          data: {},
        },
        { status: 404 }
      );
    }

    if (!profile.documents) {
      return NextResponse.json(
        {
          success: false,
          message: "Complete KYC before payment",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- AMOUNT (SERVER CONTROLLED) ----------------
    const amount = Number(process.env.PARTNER_REGISTRATION_FEE ?? 999);

    // ---------------- RAZORPAY ORDER ----------------
    const order = await razorpay.orders.create({
      amount: amount * 100, // paise
      currency: "INR",
      receipt: `pr_${profile.id.slice(0, 12)}`,
      notes: {
        profileId: profile.id,
        userId: user.id,
        type: "PARTNER_REG",
      },
    });

    // ---------------- PAYMENT RECORD ----------------
    let payment = await prisma.payment.findFirst({
      where: { partnerRegId: profile.partnerRegistration.id },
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

    if (!payment) {
      payment = await prisma.payment.create({
        data: {
          partnerRegId: profile.partnerRegistration.id,
          purpose: PaymentPurpose.PARTNERREG,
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
        message: "Payment order created successfully",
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
    return handlePrismaError(error, "Create Partner Payment Order");
  }
}
