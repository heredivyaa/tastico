import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import prisma from "@/lib/prisma";

export async function GET(
  req: Request,
  context: any
) {
  try {
    const { id } =await context.params;

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        customer: { include: { user: true } },
        city: true,
        bookingItems:true,
      },
    });

    return sendResponse({
      success: true,
      data: booking,
      message:"Fetch Booking Details Successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Fetch Booking Details Failed");
  }
}
