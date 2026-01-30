import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus, ServiceCategory } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { isAdmin } from "@/lib/isAdmin";

export async function POST(req: Request, context: any) {
  try {
    const { id: bookingId } =await context.params;

    /* ---------------- AUTH ---------------- */
    const admin:any = await getUserFromToken();
    const isadmin = await isAdmin();
        if (!isadmin) {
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

    /* ---------------- PARTNER ---------------- */
    const partner = await prisma.partnerProfile.findUnique({
      where: { id: partnerId },
      include: { user: true },
    });

    if (!partner) {
      return sendResponse({
        success: false,
        message: "Partner not found",
        status: 404,
      });
    }

    if (!partner.serviceCategories.includes(serviceCategory)) {
      return sendResponse({
        success: false,
        message: `Partner does not support ${serviceCategory}`,
        status: 400,
      });
    }

    /* ---------------- BOOKING ---------------- */
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: true,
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
        message: "Cannot assign partner to this booking",
        status: 400,
      });
    }

    /* ---------------- CHECK EXISTING ASSIGNMENT ---------------- */
    const existingAssignment = booking.bookingPartners.find(
      (bp) => bp.category === serviceCategory
    );

    // ❌ If already accepted → block
    if (existingAssignment?.accepted) {
      return sendResponse({
        success: false,
        message: `${serviceCategory} partner has already accepted this booking`,
        status: 400,
      });
    }

    /* ---------------- TRANSACTION ---------------- */
    await prisma.$transaction([
      // 🔁 Remove old assignment (if exists & not accepted)
      ...(existingAssignment
        ? [
            prisma.bookingPartner.delete({
              where: { id: existingAssignment.id },
            }),
          ]
        : []),

      // ✅ Assign new partner
      prisma.bookingPartner.create({
        data: {
          bookingId,
          partnerId,
          category: serviceCategory as ServiceCategory,
        },
      }),

      // ✅ Update booking status only once
      ...(booking.bookingPartners.length === 0
        ? [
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
          ]
        : []),
    ]);

    /* ---------------- NOTIFICATION ---------------- */
    try {
      await sendNotification({
                    userId: partner.user.id,
                    title: `New Booking Assigned Booking ID:(${bookingId.slice(0, 8)})`,
                    message: `You have been assigned as ${serviceCategory}.
                              Date: ${new Date(booking.bookingDate).toLocaleString()}
                              Please review and accept/reject the booking.`,
                    email: partner.user.email,
      });
    } catch (err) {
      console.error("Notification failed:", err);
    }

    return sendResponse({
      success: true,
      message: "Partner assigned successfully",
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "Assign Partner");
  }
}
