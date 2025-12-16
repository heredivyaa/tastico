import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    // total customers
    const totalUsers = await prisma.user.count({ where: { role: "CUSTOMER" } });

    // total bookings
    const totalBookings = await prisma.booking.count();

    // --- Correct partner counting:
    // Count only partner profiles that are approved AND whose registration payment is COMPLETED
    const totalPartners = await prisma.partnerProfile.count({
      where: {
        isPartnerApproved: true,
        partnerRegistration: {
          is: {
            payment: {
              is: {
                status: "COMPLETED",
              },
            },
          },
        },
      },
    });

    // Partners who paid but are still waiting admin approval
    const pendingApproval = await prisma.partnerProfile.findMany({
      where: {
        isPartnerApproved: false,
        partnerRegistration: {
          is: {
            payment: {
              is: {
                status: "COMPLETED",
              },
            },
          },
        },
      },
      include: { user: true, partnerRegistration: { include: { payment: true } } },
    });

    // Partners who haven't completed registration payment (or have no registration record)
    const pendingPayment = await prisma.partnerProfile.findMany({
      where: {
        OR: [
          // registration missing
          { partnerRegistration: { is: null } },
          // registration exists but payment missing
          {
            partnerRegistration: {
              is: {
                payment: { is: null },
              },
            },
          },
          // registration exists and payment exists but not completed
          {
            partnerRegistration: {
              is: {
                payment: {
                  is: {
                    status: { not: "COMPLETED" },
                  },
                },
              },
            },
          },
        ],
      },
      include: { user: true, partnerRegistration: { include: { payment: true } } },
    });

    // Bookings that still need partner assignment
    const pendingBookingAssign = await prisma.booking.findMany({
      where: { assignedById: null },
      orderBy: { createdAt: "desc" },
      take: 30,
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalUsers,
        totalBookings,
        totalPartners,
        pendingApproval,   // paid & waiting admin approval
        pendingPayment,    // missing / incomplete payment
        pendingBookingAssign,
      },
    });
  } catch (error: any) {
    console.error("ADMIN_STATS_ERROR:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
