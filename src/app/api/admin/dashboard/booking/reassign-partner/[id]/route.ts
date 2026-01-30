import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

// ❌ BLOCK reassignment in terminal states
const BLOCKED_STATUSES = new Set<BookingStatus>([
  BookingStatus.COMPLETED,
  BookingStatus.CANCELLED,
  BookingStatus.PAYMENT_FAILED,
]);

export async function POST(
  req: Request,
  context: any
) {
  try {
    const { id } =await context.params;

    // ---------------- AUTH ----------------
    const admin = await getUserFromToken();
    if (!admin || (admin.role !== "ADMIN" && admin.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- BODY ----------------
    const { newPartnerId } = await req.json();
    if (!newPartnerId) {
      return NextResponse.json(
        { error: "newPartnerId is required" },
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

    // ❌ BLOCKED STATES
    if (BLOCKED_STATUSES.has(booking.status)) {
      return NextResponse.json(
        { error: "Booking cannot be reassigned in current status" },
        { status: 400 }
      );
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      // Remove all existing partners
      prisma.bookingPartner.deleteMany({
        where: { bookingId: booking.id },
      }),

      // Assign new partner
      prisma.bookingPartner.create({
        data: {
          bookingId: booking.id,
          partnerId: newPartnerId,
        },
      }),

      // Update booking status + admin
      prisma.booking.update({
        where: { id: booking.id },
        data: {
          status: BookingStatus.ASSIGNED,
          assignedById: admin.id,
        },
      }),

      // Status history
      prisma.bookingStatusHistory.create({
        data: {
          bookingId: booking.id,
          status: BookingStatus.ASSIGNED,
        },
      }),

      // Audit log
      prisma.auditLog.create({
        data: {
          userId: admin.id,
          action: "BOOKING_PARTNER_REASSIGNED",
          meta: {
            bookingId: booking.id,
            newPartnerId,
            previousPartners: booking.bookingPartners.map(
              (bp) => bp.partnerId
            ),
          },
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Partner reassigned successfully",
    });
  } catch (err) {
    return handlePrismaError(err);
  }
}
