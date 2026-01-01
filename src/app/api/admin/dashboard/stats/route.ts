import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    // ---------------- TOTAL COUNTS ----------------
    const totalUsers = await prisma.user.count({
      where: { role: "CUSTOMER" },
    });

    const totalBookings = await prisma.booking.count();

    // Approved + Paid partners only
    const totalPartners = await prisma.partnerProfile.count({
      where: {
        isPartnerApproved: true,
        partnerRegistration: {
          is: {
            payment: {
              is: { status: "COMPLETED" },
            },
          },
        },
      },
    });

    // ---------------- PENDING APPROVAL ----------------
    const pendingApproval = await prisma.partnerProfile.findMany({
      where: {
        isPartnerApproved: false,
        partnerRegistration: {
          is: {
            payment: {
              is: { status: "COMPLETED" },
            },
          },
        },
      },
      include: {
        user: true,
        partnerRegistration: {
          include: { payment: true },
        },
      },
    });

    // ---------------- PENDING PAYMENT ----------------
    const pendingPayment = await prisma.partnerProfile.findMany({
      where: {
        OR: [
          { partnerRegistration: { is: null } },
          {
            partnerRegistration: {
              is: { payment: { is: null } },
            },
          },
          {
            partnerRegistration: {
              is: {
                payment: {
                  is: { status: { not: "COMPLETED" } },
                },
              },
            },
          },
        ],
      },
      include: {
        user: true,
        partnerRegistration: {
          include: { payment: true },
        },
      },
    });

    // ---------------- PENDING BOOKINGS ----------------
    const pendingBookingAssign = await prisma.booking.findMany({
      where: {
        assignedById: null,
      },
      orderBy: [
        { createdAt: "desc" },
        { bookingDate: "desc" },
      ],
      include: {
        city: true,
      },
      take: 30,
    });


    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Admin dashboard statistics fetched successfully",
        data: {
          stats: {
            totalUsers,
            totalBookings,
            totalPartners,
            pendingApproval,      // paid but awaiting admin approval
            pendingPayment,       // missing / incomplete payment
            pendingBookingAssign, // bookings without partner assignment
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "ADMIN_STATS_ROUTE");
  }
}
