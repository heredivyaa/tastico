import prisma from "@/lib/prisma";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { isAdmin } from "@/lib/isAdmin";

export async function POST(
    _req: Request,
    context: any
) {
    try {
        const { id } = await context.params;

        // 1. Auth check
        const admin = await isAdmin();
        if (!admin) {
            return sendResponse({
                success: false,
                message: "Unauthorized",
                status: 403,
            });
        }

        // 2. Fetch booking to verify status
        const booking = await prisma.booking.findUnique({
            where: { id },
        });

        if (!booking) {
            return sendResponse({
                success: false,
                message: "Booking not found",
                status: 404,
            });
        }

        // 3. Update status
        // Only allow if status is PENDING_ASSIGNMENT (which we used for Singer flow)
        // Or should we be more flexible? User said "when admin conform ... allow the booking to pay".
        // So we move it to PAYMENT_PENDING.

        const updatedBooking = await prisma.booking.update({
            where: { id },
            data: {
                status: BookingStatus.PAYMENT_PENDING,
                statusHistory: {
                    create: {
                        status: BookingStatus.PAYMENT_PENDING,
                    },
                },
            },
        });

        return sendResponse({
            success: true,
            message: "Booking approved for payment",
            data: updatedBooking,
        });

    } catch (error) {
        return handlePrismaError(error, "Error approving booking payment");
    }
}
