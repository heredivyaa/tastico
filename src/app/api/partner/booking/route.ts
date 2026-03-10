import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { calculatePartnerServiceCommission } from "@/app/utils/helpers/calculatePartnerServiceCommission";

export async function GET() {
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

    const bookings = await prisma.booking.findMany({
      where: {
        bookingPartners: {
          some: { partnerId: partner!.id },
        },
      },
      include: {
        customer: { include: { user: true } },
        city: true,
        bookingPartners: {
          where: { partnerId: partner!.id },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formattedBookings = bookings.map((b) => {
      const assignment = b.bookingPartners[0];
      const serviceCategory = assignment?.category;

      // Calculate settlement
      let serviceAmount = 0;
      if (b.billBreakdown && serviceCategory) {
        const field = `${serviceCategory.toLowerCase()}Charge` as keyof typeof b.billBreakdown;
        serviceAmount = (b.billBreakdown as any)[field] || 0;
      }

      const { partnerAmount } = calculatePartnerServiceCommission(serviceAmount);

      return {
        ...b,
        serviceCategory,
        settleAmount: partnerAmount,
      };
    });

    return sendResponse({
      success: true,
      data: formattedBookings,
      message: "Bookings fetched successfully",
    });
  } catch (error) {
    return handlePrismaError(error, 'Fetch booking failded')
  }
}
