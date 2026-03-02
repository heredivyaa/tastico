import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

/* ================= UTIL: LAST N MONTHS ================= */

function getLastMonths(count = 6) {
  const months = [];
  const now = new Date();

  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

    months.push({
      label: date.toLocaleString("default", { month: "short" }),
      start: new Date(date.getFullYear(), date.getMonth(), 1),
      end: new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0,
        23,
        59,
        59
      ),
    });
  }

  return months;
}

/* =====================================
   GET: Admin Dashboard Stats
===================================== */
export async function GET() {
  try {
    /* ================= DATE RANGE FOR TODAY ================= */
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    /* ================= COUNTS & LISTS ================= */
    const [
      totalUsers,
      totalBookings,
      totalPartners,
      pendingApproval,
      pendingPayment,
      pendingBookingAssign,
      todaysBookings,
    ] = await Promise.all([
      // Total customers
      prisma.user.count({
        where: { role: "CUSTOMER" },
      }),

      // Total bookings
      prisma.booking.count(),

      // Approved + Paid partners
      prisma.partnerProfile.count({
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
      }),

      // Pending partner approval (payment done)
      prisma.partnerProfile.findMany({
        where: {
          isPartnerApproved: false,
          user: { name: { not: "" } }, // Check a string field to ensure the join works without triggering ObjectID validation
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
      }),

      // Pending payment / incomplete registration
      prisma.partnerProfile.findMany({
        where: {
          user: { name: { not: "" } }, // Check a string field to ensure the join works without triggering ObjectID validation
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
      }),

      // Bookings without partner assignment
      prisma.booking.findMany({
        where: {
          assignedById: null,
        },
        orderBy: [
          { createdAt: "desc" },
          { bookingDate: "desc" },
        ],
        include: { city: true },
        take: 30,
      }),

      // ✅ TODAY'S BOOKINGS (for RecentActivity)
      prisma.booking.findMany({
        where: {
          createdAt: {
            gte: startOfToday,
            lte: endOfToday,
          },
        },
        orderBy: { createdAt: "desc" },
        include: {
          city: true,
          customer: {
            include: { user: true },
          },
        },
        take: 10,
      }),
    ]);

    /* ================= MONTHLY REVENUE ================= */
    const months = getLastMonths(6);

    const monthlyRevenue = await Promise.all(
      months.map(async (month) => {
        const result = await prisma.booking.aggregate({
          where: {
            status: "COMPLETED",
            createdAt: {
              gte: month.start,
              lte: month.end,
            },
          },
          _sum: {
            totalAmount: true,
          },
        });

        return {
          month: month.label,
          revenue: result._sum.totalAmount || 0,
        };
      })
    );

    /* ================= TOTAL REVENUE ================= */
    const totalRevenue = monthlyRevenue.reduce(
      (sum, item) => sum + item.revenue,
      0
    );

    /* ================= RESPONSE ================= */
    return sendResponse({
      success: true,
      message: "Admin dashboard statistics fetched successfully",
      status: 200,
      data: {
        stats: {
          totalUsers,
          totalBookings,
          totalPartners,
          totalRevenue,
          monthlyRevenue,
          todaysBookings,
          pendingApproval,
          pendingPayment,
          pendingBookingAssign,
        },
      },
    });
  } catch (error) {
    return handlePrismaError(error, "ADMIN_STATS_ROUTE");
  }
}
