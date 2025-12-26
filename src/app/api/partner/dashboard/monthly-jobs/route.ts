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
    const yearParam = new URL(req.url).searchParams.get("year");
    const year = Number(yearParam);

    if (!year || isNaN(year)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or missing year parameter",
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

    // ---------------- BOOKINGS ----------------
    const bookings = await prisma.booking.findMany({
      where: {
        bookingDate: {
          gte: new Date(`${year}-01-01`),
          lte: new Date(`${year}-12-31`),
        },
        bookingPartners: {
          some: { partnerId: partner.id },
        },
      },
      select: {
        bookingDate: true,
      },
    });

    // ---------------- RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Monthly jobs fetched successfully",
        data: {
          year,
          totalJobs: bookings.length,
          bookings,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "PARTNER_MONTHLY_JOBS");
  }
}
