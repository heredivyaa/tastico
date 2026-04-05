import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { calculatePartnerServiceCommission } from "@/app/utils/helpers/calculatePartnerServiceCommission";

export async function GET(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!partner) {
      return sendResponse({ success: false, message: "Partner profile not found", status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim() || "";
    const fromDate = searchParams.get("fromDate");
    const toDate = searchParams.get("toDate");
    const status = searchParams.get("status");

    // Build where clause
    const where: any = {
      bookingPartners: { some: { partnerId: partner.id } },
    };

    // Status filter
    if (status) where.status = status;

    // Date filter
    if (fromDate || toDate) {
      where.bookingDate = {
        ...(fromDate && { gte: new Date(fromDate) }),
        ...(toDate && { lte: new Date(toDate) }),
      };
    }

    // Search filter: by booking ID or customer name
    if (search) {
      const isObjectId = /^[a-f\d]{24}$/i.test(search);
      if (isObjectId) {
        where.id = search;
      } else {
        where.customer = {
          user: {
            name: { contains: search, mode: "insensitive" },
          },
        };
      }
    }

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        customer: { include: { user: true } },
        city: true,
        bookingPartners: {
          where: { partnerId: partner.id },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formattedBookings = bookings.map((b) => {
      const assignment = b.bookingPartners[0];
      const serviceCategory = assignment?.category;

      let serviceAmount = 0;
      if (b.billBreakdown && serviceCategory) {
        const field = `${serviceCategory.toLowerCase()}Charge` as keyof typeof b.billBreakdown;
        serviceAmount = (b.billBreakdown as any)[field] || 0;
      }

      const { partnerAmount } = calculatePartnerServiceCommission(serviceAmount);

      // Use admin's manual override if set, else auto-calculated
      const manualAmt = (assignment as any).manualSettleAmount;
      const settleAmount =
        manualAmt !== null && manualAmt !== undefined
          ? manualAmt
          : partnerAmount;

      return {
        ...b,
        serviceCategory,
        settleAmount,
      };
    });

    return sendResponse({
      success: true,
      data: formattedBookings,
      message: "Bookings fetched successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Fetch partner bookings");
  }
}
