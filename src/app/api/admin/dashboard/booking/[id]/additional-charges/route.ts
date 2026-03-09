import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { getUserFromToken } from "@/lib/getUserFromToken";

/**
 * PATCH /api/admin/dashboard/booking/[id]/additional-charges
 * Body: { label: string, amount: number }
 *
 * Adds (or replaces) an admin-defined additional charge on the booking.
 * Updates the booking's totalAmount accordingly.
 */
export async function PATCH(req: Request, context: any) {
    try {
        const { id } = await context.params;

        // ── Auth ──────────────────────────────────────────────
        const admin = await isAdmin();
        if (!admin) {
            return sendResponse({
                success: false,
                message: "Access denied. Admins only.",
                status: 403,
            });
        }

        // ── Validate body ─────────────────────────────────────
        const body = await req.json();
        const { label, amount } = body as { label: string; amount: number };

        if (!label || typeof label !== "string" || label.trim() === "") {
            return sendResponse({
                success: false,
                message: "Charge label is required.",
                status: 400,
            });
        }

        if (amount === undefined || typeof amount !== "number" || amount < 0) {
            return sendResponse({
                success: false,
                message: "Charge amount must be a non-negative number.",
                status: 400,
            });
        }

        // ── Fetch existing booking with breakdown ──────────────────────────
        const booking = await prisma.booking.findUnique({
            where: { id },
            select: { billBreakdown: true, totalAmount: true }
        });

        if (!booking || !booking.billBreakdown) {
            return sendResponse({
                success: false,
                message: "Booking or Bill breakdown not found.",
                status: 404,
            });
        }

        const breakdown = booking.billBreakdown;
        const previousAdditional = breakdown.additionalChargeAmount ?? 0;
        const newTotal = (breakdown.totalAmount - previousAdditional) + amount;

        // ── Update booking and embedded breakdown ──────────────────────────
        const updatedBooking = await prisma.booking.update({
            where: { id },
            data: {
                totalAmount: newTotal,
                billBreakdown: {
                    upsert: {
                        update: {
                            additionalChargeLabel: label.trim(),
                            additionalChargeAmount: amount,
                            totalAmount: newTotal,
                        },
                        set: {
                            ...breakdown,
                            additionalChargeLabel: label.trim(),
                            additionalChargeAmount: amount,
                            totalAmount: newTotal,
                        }
                    }
                }
            },
        });

        // ── Audit log ─────────────────────────────────────────
        const adminUser = await getUserFromToken();
        await prisma.auditLog.create({
            data: {
                userId: adminUser?.id,
                action: "ADDITIONAL_CHARGE_ADDED",
                meta: {
                    bookingId: id,
                    label: label.trim(),
                    amount,
                    newTotal,
                },
            },
        });

        return sendResponse({
            success: true,
            message: "Additional charge added successfully.",
            data: updatedBooking.billBreakdown,
        });
    } catch (err) {
        return handlePrismaError(err, "Additional Charges PATCH Route Error");
    }
}
