import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(req: Request) {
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

    // ---------------- QUERY PARAM ----------------
    const { searchParams } = new URL(req.url);
    const monthsParam = searchParams.get("months");
    const months = Number(monthsParam ?? 6);

    if (!months || isNaN(months) || months <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid months parameter",
          data: null,
        },
        { status: 400 }
      );
    }

    // ---------------- PARTNER ----------------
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

    // ---------------- DATE RANGE ----------------
    const fromDate = new Date();
    fromDate.setMonth(fromDate.getMonth() - months);

    // ---------------- BOOKINGS ----------------
    const bookings = await prisma.booking.findMany({
      where: {
        status: "COMPLETED",
        bookingDate: { gte: fromDate },
        bookingPartners: {
          some: { partnerId: partner.id },
        },
      },
      select: {
        totalAmount: true,
        bookingDate: true,
      },
    });

    // ---------------- AGGREGATION ----------------
    const totalEarnings = bookings.reduce(
      (sum, b) => sum + b.totalAmount,
      0
    );

    // ---------------- RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Partner earnings fetched successfully",
        data: {
          months,
          totalEarnings,
          totalBookings: bookings.length,
          bookings,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "PARTNER_EARNINGS");
  }
}
