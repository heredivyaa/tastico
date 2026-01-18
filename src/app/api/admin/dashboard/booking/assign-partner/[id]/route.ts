import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(
  req: Request,
  context: any
) {
  try {
    const { id } = await context.params;
    const bookingId = id;

    // ---------------- AUTH ----------------
    const admin = await getUserFromToken();
    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- BODY ----------------
    const { partnerId } = await req.json();

    if (!partnerId) {
      return NextResponse.json(
        { error: "partnerId is required" },
        { status: 400 }
      );
    }

    const partnerExists = await prisma.partnerProfile.findUnique({
      where: { id: partnerId },
    });

    if (!partnerExists) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }


    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { bookingPartners: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.bookingPartners.length > 0) {
      return NextResponse.json(
        { error: "Booking already assigned" },
        { status: 400 }
      );
    }


    // ✅ Booking must be ready for assignment
    if (booking.status !== BookingStatus.PENDING_ASSIGNMENT) {
      return NextResponse.json(
        { error: "Booking is not ready for assignment" },
        { status: 400 }
      );
    }

    // ❌ Prevent duplicate assignment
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
      // Assign partner
      prisma.bookingPartner.create({
        data: {
          bookingId,
          partnerId,
        },
      }),

      // Update booking status → ASSIGNED
      prisma.booking.update({
        where: { id: bookingId },
        data: {
          status: BookingStatus.ASSIGNED,
          assignedById: admin.id,
        },
      }),

      // Status history
      prisma.bookingStatusHistory.create({
        data: {
          bookingId,
          status: BookingStatus.ASSIGNED,
        },
      }),

      // Audit log to Partner
      prisma.auditLog.create({
        data: {
          userId: admin.id,
          action: "BOOKING_PARTNER_ASSIGNED",
          meta: {
            bookingId,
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
    return handlePrismaError(err, "Assign Partner to Booking");
  }
}
