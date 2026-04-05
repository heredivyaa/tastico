import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function POST(
  req: Request,
  context: any
) {
  try {
    const user = await getUserFromToken();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { id: bookingId } = await context.params;
    const { newDate } = await req.json();

    if (!newDate) return NextResponse.json({ message: "Date is required" }, { status: 400 });

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { customer: true }
    });

    if (!booking) return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    if (booking.customer.userId !== user.id) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    // Condition Check: > 24h
    const diffInMs = new Date(booking.bookingDate).getTime() - new Date().getTime();
    if (diffInMs < 24 * 60 * 60 * 1000) {
      return NextResponse.json({ message: "Within 24h, payment required" }, { status: 400 });
    }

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
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
