// api/admin/dashboard/offers-coupones/coupons/[id]/route.ts

import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";

// ============================
// GET SINGLE COUPON
// ============================
export async function GET(
  _req: Request,
  context:any
) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }

    const { id } =await context.params;

    const coupon = await prisma.coupon.findUnique({
      where: { id: id },
      include: {
        usages: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
            booking: {
              select: { id: true, totalAmount: true, createdAt: true },
            },
          },
        },
      },
    });

    if (!coupon) {
      return sendResponse({
        success: false,
        message: "Coupon not found",
        status: 404,
      });
    }

    return sendResponse({
      success: true,
      message: "Coupon fetched successfully",
      data: { coupon },
      status: 200,
    });
  } catch (err) {
    return handlePrismaError(err, "fetching coupon Route GET");
  }
}

// ============================
// UPDATE COUPON
// ============================
export async function PUT(
  req: Request,
    context:any
) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }
    const { id } =await context.params;
    const body = await req.json();

    const coupon = await prisma.coupon.update({
      where: { id: id },
      data: {
        code: body.code,
        description: body.description,
        discountType: body.discountType,
        discountValue: body.discountValue,
        maxDiscount: body.maxDiscount,
        minAmount: body.minAmount,
        expiryDate: body.expiryDate ? new Date(body.expiryDate) : undefined,
        maxUsagePerUser: body.maxUsagePerUser,
      },
    });

    return sendResponse({
      success: true,
      message: "Coupon updated successfully",
      data: { coupon },
      status: 200,
    });
  } catch (err) {
    return handlePrismaError(err, "updating coupon Route PUT");
  }
}

// ============================
// DELETE COUPON (OPTIONAL)
// ============================
export async function DELETE(
  _req: Request,
    context:any
) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }
    const { id } =await context.params;

    await prisma.coupon.delete({
      where: { id: id },
    });

    return sendResponse({
      success: true,
      message: "Coupon deleted successfully",
      status: 200,
    });
  } catch (err) {
    return handlePrismaError(err, "deleting coupon Route DELETE");
  }
}
