import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { isAdmin } from "@/lib/isAdmin";

export async function POST(req: Request, context: any) {
  try {
    const { id: bookingId } = await context.params;

    /* ---------------- AUTH ---------------- */
    const admin: any = await getUserFromToken();
    const isadmin = await isAdmin();

    if (!admin || !isadmin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }

    /* ---------------- BODY ---------------- */
    const { partnerId, serviceCategory } = await req.json();

    if (!partnerId || !serviceCategory) {
      return sendResponse({
        success: false,
        message: "partnerId and serviceCategory are required",
        status: 400,
      });
    }

    /* ---------------- BOOKING ---------------- */
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: {
          include: {
            partner: {
              include: { user: true },
            },
          },
        },
      },
    });

    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    if (
      booking.status === BookingStatus.CANCELLED ||
      booking.status === BookingStatus.COMPLETED
    ) {
      return sendResponse({
        success: false,
        message: "Cannot cancel assignment for this booking",
        status: 400,
      });
    }

    /* ---------------- FIND ASSIGNMENT ---------------- */
    const assignment = booking.bookingPartners.find(
      (bp) =>
        bp.partnerId === partnerId &&
        bp.category === serviceCategory
    );

    if (!assignment) {
      return sendResponse({
        success: false,
        message: "Partner assignment not found",
        status: 404,
      });
    }

    // ❌ Block if already accepted
    if (assignment.accepted) {
      return sendResponse({
        success: false,
        message: "Cannot cancel. Partner has already accepted the booking",
        status: 400,
      });
    }

    /* ---------------- TRANSACTION ---------------- */
    await prisma.$transaction(async (tx) => {
      // ❌ Remove assignment
      await tx.bookingPartner.delete({
        where: { id: assignment.id },
      });

      // 🔁 Check remaining assignments
      const remainingAssignments = await tx.bookingPartner.count({
        where: { bookingId },
      });

      // ⬅ If no partners left, move booking back
      if (remainingAssignments === 0) {
        await tx.booking.update({
          where: { id: bookingId },
          data: {
            status: BookingStatus.PENDING_ASSIGNMENT,
          },
        });

        await tx.bookingStatusHistory.create({
          data: {
            bookingId,
            status: BookingStatus.PENDING_ASSIGNMENT,
          },
        });
      }
    });

    /* ---------------- NOTIFICATION ---------------- */
    try {
      await sendNotification({
        userId: assignment.partner.user.id,
        title: `Booking Assignment Cancelled`,
        message: `Your assignment for booking (${bookingId.slice(
          0,
          8
        )}) as ${serviceCategory} has been cancelled by admin.`,
        email: assignment.partner.user.email,
      });
    } catch (err) {
      console.error("Notification failed:", err);
    }

    return sendResponse({
      success: true,
      message: "Partner assignment cancelled successfully",
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "Cancel Partner Assignment");
  }
}
