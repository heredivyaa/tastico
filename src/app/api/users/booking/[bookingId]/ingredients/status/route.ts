// src/app/api/bookings/[bookingId]/ingredients/status/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { PaymentPurpose } from "@/generated/prisma/enums";

export async function GET(
  _req: Request,
  context: any
) {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const { bookingId } =await context.params;

    const payment = await prisma.payment.findFirst({
      where: {
        bookingId,
        purpose: PaymentPurpose.INGREDIENT,
      },
    });

    if (!payment) {
      return sendResponse({
        success: false,
        message: "Ingredient payment not found",
        status: 404,
      });
    }

    return sendResponse({
      success: true,
      message: "Ingredient payment status fetched",
      data: {
        status: payment.status,
        amount: payment.amount,
        razorpayOrderId: payment.razorpayOrderId,
        razorpayPaymentId: payment.razorpayPaymentId,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Ingredient Payment Status Route");
  }
}
