import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { getUserFromToken } from "@/lib/getUserFromToken";

/**
 * PATCH /api/admin/dashboard/booking/[id]/items
 * Body: { items: { menuItemId: string, quantity: number }[] }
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

    const body = await req.json();
    const { items } = body as { items: { menuItemId: string; quantity: number }[] };

    if (!Array.isArray(items)) {
      return sendResponse({
        success: false,
        message: "Items array is required.",
        status: 400,
      });
    }

    // ── Fetch existing booking ──────────────────────────
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        coupon: true,
      },
    });

    if (!booking || !booking.billBreakdown) {
      return sendResponse({
        success: false,
        message: "Booking or Bill breakdown not found.",
        status: 404,
      });
    }

    // ── Fetch Menu Item Prices ──────────────────────────
    const menuItemIds = items.map((i) => i.menuItemId);
    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: menuItemIds } },
    });

    // ── Calculate New Menu Total ────────────────────────
    let newMenuTotal = 0;
    const validatedItems = items.map((item) => {
      const dbItem = menuItems.find((mi) => mi.id === item.menuItemId);
      if (!dbItem) throw new Error(`Menu item ${item.menuItemId} not found`);
      newMenuTotal += dbItem.price * item.quantity;
      return {
        menuItemId: item.menuItemId,
        quantity: item.quantity,
      };
    });

    // ── Recalculate Bill Breakdown ──────────────────────
    const prevBreakdown = booking.billBreakdown;
    
    // In this system, cookCharge or chefCharge is (menuTotal + guestAmount)
    // We need to keep other items (waiter, bartender, cleaner, singer, ingredient, platform, event) same
    // but update cookCharge/chefCharge based on newMenuTotal.

    let cookCharge = 0;
    let chefCharge = 0;

    if (booking.serviceCategory === "COOK") {
      cookCharge = newMenuTotal + (prevBreakdown.guestAmount || 0);
    } else if (booking.serviceCategory === "CHEF") {
      chefCharge = newMenuTotal + (prevBreakdown.guestAmount || 0);
    }

    const grossTotal = 
      cookCharge +
      chefCharge +
      (prevBreakdown.waiterCharge || 0) +
      (prevBreakdown.bartenderCharge || 0) +
      (prevBreakdown.cleanerCharge || 0) +
      (prevBreakdown.singerCharge || 0) +
      (prevBreakdown.ingredientTotal || 0) +
      (prevBreakdown.platformFee || 0) +
      (prevBreakdown.eventCharges || 0) +
      (prevBreakdown.additionalChargeAmount || 0);

    // ── Recalculate Discount ───────────────────────────
    let discountAmount = 0;
    if (booking.coupon) {
      const coupon = booking.coupon;
      if (coupon.discountType === "PERCENTAGE") {
        discountAmount = (grossTotal * coupon.discountValue) / 100;
        if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
          discountAmount = coupon.maxDiscount;
        }
      } else if (coupon.discountType === "FLAT") {
        discountAmount = coupon.discountValue;
      }
      if (discountAmount > grossTotal) discountAmount = grossTotal;
    }

    const netTotal = grossTotal - discountAmount;

    // ── Update booking ──────────────────────────────────
    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: {
        totalAmount: netTotal,
        bookingItems: {
          set: validatedItems,
        },
        billBreakdown: {
          upsert: {
            update: {
              menuTotal: newMenuTotal,
              cookCharge,
              chefCharge,
              totalAmount: netTotal, // The breakdown total is net total in this app
            },
            set: {
              ...prevBreakdown,
              menuTotal: newMenuTotal,
              cookCharge,
              chefCharge,
              totalAmount: netTotal,
            },
          },
        },
      },
    });

    // ── Audit log ─────────────────────────────────────────
    const adminUser = await getUserFromToken();
    await prisma.auditLog.create({
      data: {
        userId: adminUser?.id,
        action: "BOOKING_ITEMS_UPDATED",
        meta: {
          bookingId: id,
          oldItems: booking.bookingItems,
          newItems: validatedItems,
          oldTotal: booking.totalAmount,
          newTotal: netTotal,
        },
      },
    });

    return sendResponse({
      success: true,
      message: "Booking items updated successfully.",
      data: updatedBooking.billBreakdown,
    });
  } catch (err: any) {
    return handlePrismaError(err, "Booking Items PATCH Route Error");
  }
}
