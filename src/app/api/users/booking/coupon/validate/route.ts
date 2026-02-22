
import { sendResponse } from "@/app/utils/sendResponse";
import prisma from "@/lib/prisma";
import dayjs from "dayjs";

export async function POST(req: Request) {
    try {
        const { code, totalAmount, userId } = await req.json();

        if (!code || !totalAmount) {
            return sendResponse({
                success: false,
                message: "Coupon code and total amount are required",
                status: 400,
            });
        }

        const coupon = await prisma.coupon.findUnique({
            where: { code },
        });

        if (!coupon) {
            return sendResponse({
                success: false,
                message: "Invalid coupon code",
                status: 404,
            });
        }

        // Check Active
        if (!coupon.active) {
            return sendResponse({
                success: false,
                message: "Coupon is inactive",
                status: 400,
            });
        }

        // Check Expiry
        if (dayjs().isAfter(dayjs(coupon.expiryDate))) {
            return sendResponse({
                success: false,
                message: "Coupon has expired",
                status: 400,
            });
        }

        // Check Min Amount
        if (coupon.minAmount && totalAmount < coupon.minAmount) {
            return sendResponse({
                success: false,
                message: `Minimum amount of ₹${coupon.minAmount} required`,
                status: 400,
            });
        }

        // Check Max Usage Per User (if userId provided)
        if (userId && coupon.maxUsagePerUser) {
            const usageCount = await prisma.couponUsage.count({
                where: {
                    couponId: coupon.id,
                    userId: userId,
                },
            });

            if (usageCount >= coupon.maxUsagePerUser) {
                return sendResponse({
                    success: false,
                    message: "Coupon usage limit exceeded for this user",
                    status: 400,
                });
            }
        }

        // Calculate Discount
        let discount = 0;
        if (coupon.discountType === "PERCENTAGE") {
            discount = (totalAmount * coupon.discountValue) / 100;
            if (coupon.maxDiscount && discount > coupon.maxDiscount) {
                discount = coupon.maxDiscount;
            }
        } else if (coupon.discountType === "FLAT") {
            discount = coupon.discountValue;
        }

        // Ensure discount doesn't exceed total
        if (discount > totalAmount) {
            discount = totalAmount;
        }

        return sendResponse({
            success: true,
            message: "Coupon applied successfully",
            data: {
                couponId: coupon.id,
                code: coupon.code,
                discount,
                finalAmount: totalAmount - discount,
            },
        });
    } catch (error) {
        console.error("Coupon validation error:", error);
        return sendResponse({
            success: false,
            message: "Internal server error",
            status: 500,
        });
    }
}
