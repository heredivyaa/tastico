import prisma from "@/lib/prisma";
import crypto from "crypto";
import razorpay from "@/app/utils/razorpay";
import { PaymentPurpose, PaymentStatus } from "@prisma/client";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request, context: any) {
  try {
    const { bookingId } = await context.params;

    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const { action, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      await req.json();

    /* ---------------- FETCH BOOKING ---------------- */
    const booking = await prisma.booking.findFirst({
      where: {
        id: bookingId,
        customer: { userId: user.id },
      },
    });

    if (!booking || !booking.billBreakdown) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    const ingredientAmount = booking.billBreakdown.ingredientTotal;

    /* ---------------- VALIDATE AMOUNT ---------------- */
    if (!ingredientAmount || ingredientAmount <= 0) {
      return sendResponse({
        success: false,
        message: "No ingredient amount to pay",
        status: 400,
      });
    }

    // ==================================================
    // 🟢 CREATE PAYMENT ORDER
    // ==================================================
    if (action === "create") {
      const existingPayment = await prisma.payment.findFirst({
        where: {
          bookingId,
          purpose: PaymentPurpose.INGREDIENT,
          status: PaymentStatus.PENDING,
        },
      });

      if (existingPayment) {
        return sendResponse({
          success: true,
          message: "Ingredient payment already exists",
          data: {
            orderId: existingPayment.razorpayOrderId,
            amount: existingPayment.amount,
            key: process.env.RAZORPAY_KEY_ID,
          },
          status: 200,
        });
      }

      const order = await razorpay.orders.create({
        amount: ingredientAmount * 100,
        currency: "INR",
        receipt: `ing_${booking.id.slice(0, 20)}`,
      });

      await prisma.payment.create({
        data: {
          bookingId,
          purpose: PaymentPurpose.INGREDIENT,
          razorpayOrderId: order.id,
          amount: ingredientAmount,
          status: PaymentStatus.PENDING,
        },
      });

      return sendResponse({
        success: true,
        message: "Ingredient payment order created",
        data: {
          orderId: order.id,
          amount: ingredientAmount,
          key: process.env.RAZORPAY_KEY_ID,
        },
        status: 201,
      });
    }

    // ==================================================
    // 🔵 VERIFY PAYMENT
    // ==================================================
    if (action === "verify") {
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest("hex");

      if (expectedSignature !== razorpaySignature) {
        return sendResponse({
          success: false,
          message: "Invalid payment signature",
          status: 400,
        });
      }

      /* ---- Update INGREDIENT payment ---- */
      await prisma.$transaction([
        prisma.payment.updateMany({
          where: {
            razorpayOrderId,
            purpose: PaymentPurpose.INGREDIENT,
          },
          data: {
            razorpayPaymentId,
            status: PaymentStatus.COMPLETED,
          },
        }),

        /* ---- Mark ingredients paid in Booking document ---- */
        prisma.booking.update({
          where: { id: bookingId },
          data: {
            billBreakdown: {
              upsert: {
                update: { ingredientsPaid: true },
                set: {
                  ...booking.billBreakdown,
                  ingredientsPaid: true
                }
              }
            },
          },
        })
      ]);

      return sendResponse({
        success: true,
        message: "Ingredient payment successful",
      });
    }

    return sendResponse({
      success: false,
      message: "Invalid action",
      status: 400,
    });
  } catch (error) {
    return handlePrismaError(error, "Ingredient Payment Route");
  }
}
