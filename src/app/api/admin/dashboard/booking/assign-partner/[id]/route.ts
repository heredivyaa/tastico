import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";


export async function POST(req: Request, context: any) {
  try {
    const { id: bookingId } = await context.params;

    // ---------------- AUTH ----------------
    const admin = await getUserFromToken();
    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ---------------- BODY ----------------
    const { partnerId } = await req.json();
    if (!partnerId) {
      return NextResponse.json(
        { error: "partnerId is required" },
        { status: 400 }
      );
    }

    const partner = await prisma.partnerProfile.findUnique({
      where: { id: partnerId },
      include: { user: true },
    });

    if (!partner) {
      return NextResponse.json({ error: "Partner not found" }, { status: 404 });
    }

    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { bookingPartners: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    if (booking.bookingPartners.length > 0) {
      return NextResponse.json(
        { error: "Booking already assigned" },
        { status: 400 }
      );
    }

    if (booking.status !== BookingStatus.PENDING_ASSIGNMENT) {
      return NextResponse.json(
        { error: "Booking is not ready for assignment" },
        { status: 400 }
      );
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.bookingPartner.create({
        data: { bookingId, partnerId },
      }),

      prisma.booking.update({
        where: { id: bookingId },
        data: {
          status: BookingStatus.ASSIGNED,
          assignedById: admin.id,
        },
      }),

      prisma.bookingStatusHistory.create({
        data: {
          bookingId,
          status: BookingStatus.ASSIGNED,
        },
      }),
    ]);

    // ---------------- NOTIFICATION ----------------
    try {
      await sendNotification({
        userId: partner.user.id,
        title: `New Booking Assigned ID:${bookingId.slice(0, 8)}`,
        message: `Please review the booking scheduled on ${new Date(booking.bookingDate).toLocaleString()}.
                  Address: ${booking.addressLine1}, ${booking.addressLine2} ,check details for more info. 
                  and Accept or Reject the booking.`,
        email: partner.user.email,
      });
    } catch (err) {
      console.error("Notification failed:", err);
    }

    return NextResponse.json({
      success: true,
      message: "Partner assigned successfully",
    });
  } catch (err) {
    return handlePrismaError(err, "Assign Partner to Booking");
  }
}
