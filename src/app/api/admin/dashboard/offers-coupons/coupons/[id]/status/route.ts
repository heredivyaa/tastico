// api/admin/dashboard/offers-coupones/coupons/[id]/status/route.ts
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";

// ============================
// ENABLE / DISABLE COUPON
// ============================
export async function PATCH(
  req: Request,
  context: any
) {
  try {
    // -------- ADMIN AUTH --------
    const admin = await isAdmin();
    if (!admin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
    }

    const {id}=await context.params;

    const body = await req.json();

    if (typeof body.active !== "boolean") {
      return sendResponse({
        success: false,
        message: "`active` must be a boolean value",
        status: 400,
      });
    }

    const coupon = await prisma.coupon.update({
      where: { id: id },
      data: { active: body.active },
    });

    return sendResponse({
      success: true,
      message: `Coupon ${body.active ? "enabled" : "disabled"} successfully`,
      data: { coupon },
      status: 200,
    });
  } catch (err) {
    return handlePrismaError(err, "updating coupon status Route PATCH");
  }
}
