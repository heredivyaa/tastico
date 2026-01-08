import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try{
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
    },
    orderBy: { createdAt: "desc" },
  });

  return sendResponse({
    success: true,
    data: bookings,
    message:'Bookings get Successfully',
  });
  }catch(error){
    return handlePrismaError(error,'Fetch booking failded')
  }
}
