import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { NextRequest } from "next/server";

/**
 * PATCH /api/admin/booking/[id]/partner-settle-amount
 * Body: { bookingPartnerId: string, manualSettleAmount: number | null }
 * Sets or clears the admin override for a partner's settle amount on a booking.
 */
export async function PATCH(req: NextRequest, context: any) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({ success: false, message: "Unauthorized", status: 401 });
    }

    const { id: bookingId } = await context.params;
    const { bookingPartnerId, manualSettleAmount } = await req.json();

    if (!bookingPartnerId) {
      return sendResponse({ success: false, message: "bookingPartnerId is required", status: 400 });
    }

    // Validate that this bookingPartner belongs to the booking
    const bp = await prisma.bookingPartner.findFirst({
      where: { id: bookingPartnerId, bookingId },
    });

    if (!bp) {
      return sendResponse({ success: false, message: "BookingPartner not found", status: 404 });
    }

    const updated = await prisma.bookingPartner.update({
      where: { id: bookingPartnerId },
      data: {
        manualSettleAmount:
          manualSettleAmount !== null && manualSettleAmount !== undefined
            ? Number(manualSettleAmount)
            : null,
      } as any,
    });

    return sendResponse({
      success: true,
      message: "Settle amount updated successfully",
      data: { manualSettleAmount: (updated as any).manualSettleAmount },
      status: 200,
    });
  } catch (error) {
    return handlePrismaError(error, "PATCH partner-settle-amount");
  }
}
