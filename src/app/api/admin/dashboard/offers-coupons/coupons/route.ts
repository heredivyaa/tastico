// api/admin/dashboard/offers-coupons/coupons/route.ts
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";

export async function GET() {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }

    const coupons = await prisma.coupon.findMany({
      orderBy: { expiryDate: "desc" },
      include: {
        _count: { select: { usages: true } },
      },
    });

    return sendResponse({
      success: true,
      message: "Coupons fetched successfully",
      data: { coupons },
      status: 200,
    });
  } catch (err) {
    return handlePrismaError(err, "fetching coupons Route GET");
  }
}

export async function POST(req: Request) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }

    const body = await req.json();

    if (!body.code || !body.discountType || !body.discountValue || !body.expiryDate) {
      return sendResponse({
        success: false,
        message: "Missing required fields",
        status: 400,
      });
    }

    const code = body.code.toUpperCase();

    const existing = await prisma.coupon.findUnique({ where: { code } });
    if (existing) {
      return sendResponse({
        success: false,
        message: "Coupon code already exists",
        status: 409,
      });
    }

    const coupon = await prisma.coupon.create({
      data: {
        code,
        description: body.description,
        discountType: body.discountType,
        discountValue: body.discountValue,
        maxDiscount: body.maxDiscount,
        minAmount: body.minAmount,
        expiryDate: new Date(body.expiryDate),
        maxUsagePerUser: body.maxUsagePerUser,
        active: true,
      },
    });

    return sendResponse({
      success: true,
      message: "Coupon created successfully",
      data: { coupon },
      status: 201,
    });
  } catch (err) {
    return handlePrismaError(err, "creating coupon Route POST");
  }
}
