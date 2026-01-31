import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus, ServiceCategory } from "@/generated/prisma/enums";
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

    /* ---------------- DUPLICATE CHECK ---------------- */
    const alreadyAssigned = booking.bookingPartners.find(
      (bp) =>
        bp.partnerId === partnerId &&
        bp.category === serviceCategory
    );

    if (alreadyAssigned) {
      return sendResponse({
        success: false,
        message: "This partner is already assigned for this service category",
        status: 400,
      });
    }

    /* ---------------- TRANSACTION ---------------- */
    await prisma.$transaction(async (tx) => {
      // ✅ Create new partner assignment
      await tx.bookingPartner.create({
        data: {
          bookingId,
          partnerId,
          category: serviceCategory as ServiceCategory,
        },
      });

      // ✅ Update booking status ONLY ONCE
      if (booking.status !== BookingStatus.ASSIGNED) {
        await tx.booking.update({
          where: { id: bookingId },
          data: {
            status: BookingStatus.ASSIGNED,
            assignedById: admin.id,
          },
        });

        await tx.bookingStatusHistory.create({
          data: {
            bookingId,
            status: BookingStatus.ASSIGNED,
          },
        });
      }
    });

    /* ---------------- NOTIFICATION ---------------- */
    try {
      await sendNotification({
        userId: partner.user.id,
        title: `New Booking Assigned (ID: ${bookingId.slice(0, 8)})`,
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
