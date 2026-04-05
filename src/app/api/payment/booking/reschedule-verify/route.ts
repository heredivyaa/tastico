import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function POST(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { 
      razorpayOrderId, 
      razorpayPaymentId, 
      razorpaySignature, 
      bookingId, 
      newDate 
    } = await req.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !bookingId || !newDate) {
       return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) return NextResponse.json({ message: "Secret missing" }, { status: 500 });

    const hmac = crypto.createHmac("sha256", secret);
    hmac.update(razorpayOrderId + "|" + razorpayPaymentId);
    const generatedSignature = hmac.digest("hex");

    if (generatedSignature !== razorpaySignature) {
       return NextResponse.json({ message: "Signature verification failed" }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { customer: true }
    });

    if (!booking) return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    if (booking.customer.userId !== user.id) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    // Payment marked as completed
    await prisma.payment.updateMany({
       where: { razorpayOrderId },
       data: { status: "COMPLETED", razorpayPaymentId }
    });

    // Update the booking date
    await prisma.booking.update({
       where: { id: bookingId },
       data: {
          bookingDate: new Date(newDate),
          statusHistory: {
            push: {
               status: booking.status
            }
          }
       }
    });

    return NextResponse.json({ message: "Rescheduled successfully" });
  } catch (error) {
     console.error(error);
     return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
