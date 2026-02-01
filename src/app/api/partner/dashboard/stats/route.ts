import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";

export async function GET(req: Request) {
  try {
    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    /* ---------------- PARTNER PROFILE ---------------- */
    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });

    if (!partner) {
      return NextResponse.json(
        { success: false, message: "Partner not found" },
        { status: 404 }
      );
    }

    /* ---------------- TODAY RANGE ---------------- */
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    /* ---------------- BOOKINGS VIA BOOKINGPARTNER ---------------- */
    const bookingPartners = await prisma.bookingPartner.findMany({
      where: {
        partnerId: partner.id,
      },
      include: {
        booking: {
          include: {
            customer: { include: { user: true } },
            city: true,
          },
        },
      },
    });

    /* ---------------- STATS ---------------- */
    const total = bookingPartners.length;

    const today = bookingPartners.filter(
      (b) =>
        b.booking.startTime >= startOfDay &&
        b.booking.startTime <= endOfDay
    ).length;

    const completed = bookingPartners.filter(
      (b) => b.booking.status === BookingStatus.COMPLETED
    ).length;

    const pending = bookingPartners.filter(
      (b) => b.accepted === false
    ).length;

    /* ---------------- PENDING BOOKINGS (NOT ACCEPTED) ---------------- */
    const pendingBookings = bookingPartners
      .filter((b) => b.accepted === false)
      .map((b) => b.booking);

    /* ---------------- CHART DATA (MONTHLY) ---------------- */
    const monthlyMap: Record<
      string,
      { earnings: number; jobs: number }
    > = {};

    bookingPartners.forEach((bp) => {
      if (bp.booking.status !== BookingStatus.COMPLETED) return;

      const key = new Date(bp.booking.bookingDate).toLocaleString(
        "default",
        {
          month: "short",
          year: "numeric",
        }
      );

      if (!monthlyMap[key]) {
        monthlyMap[key] = { earnings: 0, jobs: 0 };
      }

      monthlyMap[key].earnings += bp.booking.totalAmount;
      monthlyMap[key].jobs += 1;
    });

    const chartData = Object.entries(monthlyMap).map(
      ([month, v]) => ({
        month,
        earnings: v.earnings,
        jobs: v.jobs,
      })
    );

    /* ---------------- RESPONSE ---------------- */
    return NextResponse.json({
      success: true,
      data: {
        stats: {
          today,
          pending,
          completed,
          total,
        },
        pendingBookings,
        chartData,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
