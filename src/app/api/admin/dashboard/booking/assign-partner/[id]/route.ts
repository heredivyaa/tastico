import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(
  req: Request,
  context:any,
) {
  try {
    const { id } = await context.params;

    // ---------------- AUTH ----------------
    const admin = await getUserFromToken();
    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ---------------- BODY ----------------
    const { partnerId } = await req.json();
    if (!partnerId) {
      return NextResponse.json(
        { error: "partnerId required" },
        { status: 400 }
      );
    }

    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { bookingPartners: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.status !== BookingStatus.PENDING_ASSIGNMENT && booking.bookingPartners.length > 0) {
      return NextResponse.json(
        { error: "Booking not ready for assignment" },
        { status: 400 }
      );
    }

    // ❌ prevent duplicate assignment
    const alreadyAssigned = booking.bookingPartners.some(
      (bp) => bp.partnerId === partnerId
    );

    if (alreadyAssigned) {
      return NextResponse.json(
        { error: "Partner already assigned to this booking" },
        { status: 400 }
      );
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.bookingPartner.create({
        data: {
          bookingId: booking.id,
          partnerId,
        },
      }),

      prisma.booking.update({
        where: { id: booking.id },
        data: {
          status: BookingStatus.CONFIRMED,
          assignedById: admin.id,
        },
      }),

      prisma.bookingStatusHistory.create({
        data: {
          bookingId: booking.id,
          status: BookingStatus.CONFIRMED,
        },
      }),

      prisma.auditLog.create({
        data: {
          userId: admin.id,
          action: "BOOKING_PARTNER_ASSIGNED",
          meta: {
            bookingId: booking.id,
            partnerId,
          },
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Partner assigned successfully",
    });
  } catch (err) {
    return handlePrismaError(err, 'Assign Partner to Booking Route');
  }
}
