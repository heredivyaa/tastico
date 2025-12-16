// app/api/payment/create-order/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import razorpay from "@/app/utils/razorpay";

export async function POST(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { type } = await req.json();

    if (type !== "PARTNER_REG") {
      return NextResponse.json(
        { error: "Invalid payment type" },
        { status: 400 }
      );
    }

    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: { documents: true, partnerRegistration: true },
    });

    if (!profile || !profile.partnerRegistration) {
      return NextResponse.json(
        { error: "Partner profile not found" },
        { status: 404 }
      );
    }

    if (!profile.documents) {
      return NextResponse.json(
        { error: "Complete KYC before payment" },
        { status: 400 }
      );
    }

    // ✅ SERVER-DEFINED AMOUNT (SECURE)
    const amount = Number(process.env.PARTNER_REGISTRATION_FEE ?? 999);

    // Razorpay expects paise
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `pr_${profile.id.slice(0, 12)}`,
      notes: {
        profileId: profile.id,
        userId: user.id,
        type: "PARTNER_REG",
      },
    });

    // SINGLE PAYMENT PER REGISTRATION
    let payment = await prisma.payment.findFirst({
      where: { partnerRegId: profile.partnerRegistration.id },
    });

    if (payment?.status === "COMPLETED") {
      return NextResponse.json(
        { error: "Payment already completed" },
        { status: 400 }
      );
    }

    if (!payment) {
      payment = await prisma.payment.create({
        data: {
          partnerRegId: profile.partnerRegistration.id,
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

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount, // ✅ paise
      currency: "INR",
      razorpayKey: process.env.RAZORPAY_KEY_ID,
      paymentDbId: payment.id,
    });
  } catch (error) {
    return handlePrismaError(error, "Create Partner Payment Order");
  }
}
