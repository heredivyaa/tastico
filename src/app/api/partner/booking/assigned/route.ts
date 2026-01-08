import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET() {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();

    if (!user || user.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized access",
        status: 401,
      });
    }

    // ---------------- PARTNER PROFILE ----------------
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

    // ---------------- BOOKINGS ----------------
    const bookings = await prisma.booking.findMany({
      where: {
        bookingPartners: {
          some: { partnerId: partner.id },
        },
      },
      orderBy: { bookingDate: "asc" },
      include: {
        customer: {
          include: { user: true },
        },
        city: true,
        eventType: true,
        bookingPartners: {
          include: {
            partner: {
              include: { user: true },
            },
          },
        },
        bookingOtp: true,
      },
    });

    // ---------------- RESPONSE ----------------
    return sendResponse({
      success: true,
      message: "Assigned bookings fetched successfully",
      data: {
        total: bookings.length,
        bookings,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "PARTNER_ASSIGNED_BOOKINGS");
  }
}
