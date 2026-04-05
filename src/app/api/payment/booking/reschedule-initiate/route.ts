import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import razorpay from "@/app/utils/razorpay";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { PaymentPurpose } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { bookingId, amount } = await req.json();
    if (!bookingId || !amount) return NextResponse.json({ message: "Missing fields" }, { status: 400 });

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { customer: true }
    });

    if (!booking) return NextResponse.json({ message: "Not found" }, { status: 404 });
    if (booking.customer.userId !== user.id) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    // Ensure it's 199
    const orderAmount = 199;

    const order = await razorpay.orders.create({
      amount: orderAmount * 100,
      currency: "INR",
      receipt: `resched_${booking.id.slice(0, 10)}`,
      notes: { bookingId: booking.id, userId: user.id, type: "RESCHEDULE" },
    });

    // Create a pending payment
    const payment = await prisma.payment.create({
       data: {
         bookingId: booking.id,
         amount: orderAmount,
         razorpayOrderId: order.id,
         status: "PENDING",
         purpose: "RESCHEDULE" as any // In case it's not in enum yet
       }
    });

    return NextResponse.json({
      orderId: order.id,
      razorpayKey: process.env.RAZORPAY_KEY_ID,
      paymentId: payment.id
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
