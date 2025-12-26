import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access",
          data: null,
        },
        { status: 401 }
      );
    }

    // ---------------- PARTNER PROFILE ----------------
    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!partner) {
      return NextResponse.json(
        {
          success: false,
          message: "Partner profile not found",
          data: null,
        },
        { status: 404 }
      );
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
    return NextResponse.json(
      {
        success: true,
        message: "Assigned bookings fetched successfully",
        data: {
          total: bookings.length,
          bookings,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "PARTNER_ASSIGNED_BOOKINGS");
  }
}
