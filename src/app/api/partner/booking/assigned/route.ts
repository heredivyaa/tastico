import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET() {
  try {
    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();

    if (!user || user.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized access",
        status: 401,
      });
    }

    /* ---------------- PARTNER PROFILE ---------------- */
    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!partner) {
      return sendResponse({
        success: false,
        message: "Partner profile not found",
        status: 404,
      });
    }

    /* ---------------- FETCH ASSIGNMENTS ---------------- */
    const assignments = await prisma.bookingPartner.findMany({
      where: {
        partnerId: partner.id,
      },
      include: {
        booking: {
          include: {
            customer: {
              include: {
                user: {
                  select: {
                    name: true,
                    phone: true,
                  },
                },
              },
            },
            billBreakdown: true,
          },
        },
      },
      orderBy: {
        assignedAt: "desc",
      },
    });

    /* ---------------- SHAPE RESPONSE ---------------- */
    const bookings = assignments.map((bp) => ({
      assignmentId: bp.id,
      serviceCategory: bp.category,
      accepted: bp.accepted,
      assignedAt: bp.assignedAt,

      booking: {
        id: bp.booking.id,
        status: bp.booking.status,
        bookingDate: bp.booking.bookingDate,
        startTime: bp.booking.startTime,
        endTime: bp.booking.endTime,
        guestCount: bp.booking.guestCount,
        totalAmount: bp.booking.totalAmount,

        addressLine1: bp.booking.addressLine1,
        addressLine2: bp.booking.addressLine2,

        customer: {
          name: bp.booking.customer?.user?.name ?? "N/A",
          phone: bp.booking.customer?.user?.phone ?? null,
        },
      },
    }));

    /* ---------------- RESPONSE ---------------- */
    return sendResponse({
      success: true,
      message: "Assigned bookings fetched successfully",
      data: {
        total: bookings.length,
        bookings,
      },
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "PARTNER_ASSIGNED_BOOKINGS");
  }
}
