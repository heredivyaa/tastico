// app/api/users/cart/add/route.ts
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function POST(req: Request) {
  try {
    const user = await getUserFromToken();

    // 🔐 Only login required
    if (!user?.id) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
        route: "POST /api/users/cart/add",
      });
    }
    // 🔐 Only login required
    if (user?.role==='ADMIN') {
      return sendResponse({
        success: false,
        message: "Admin Can not to Add to Cart",
        status: 401,
        route: "POST /api/users/cart/add",
      });
    }

    

    const userId = user.id;

    const {
      type,
      partnerId,   
      menuItemId,
      eventTypeId,
      quantity = 1,
    } = await req.json();

    if (!type) {
      return sendResponse({
        success: false,
        message: "Cart item type is required",
        status: 400,
        route: "POST /api/users/cart/add",
      });
    }

    // ---------- PARTNER ----------
    if (type === "PARTNER") {
      if (!partnerId) {
        return sendResponse({
          success: false,
          message: "Partner ID is required",
          status: 400,
          route: "POST /api/users/cart/add",
        });
      }

      // partnerId === partner.userId (which is fine)
      const exists = await prisma.userCartItem.findFirst({
        where: { userId, partnerId },
      });

      if (exists) {
        return sendResponse({
          success: false,
          message: "Partner already in cart",
          status: 409,
          route: "POST /api/users/cart/add",
        });
      }

      await prisma.userCartItem.create({
        data: {
          userId,
          type: "PARTNER",
          partnerId,
        },
      });
    }

    // ---------- EVENT ----------
    if (type === "EVENT_TYPE") {
      if (!eventTypeId) {
        return sendResponse({
          success: false,
          message: "Event type ID is required",
          status: 400,
          route: "POST /api/users/cart/add",
        });
      }

      const exists = await prisma.userCartItem.findFirst({
        where: { userId, eventTypeId },
      });

      if (exists) {
        return sendResponse({
          success: false,
          message: "Event already in cart",
          status: 409,
          route: "POST /api/users/cart/add",
        });
      }

      await prisma.userCartItem.create({
        data: {
          userId,
          type: "EVENT_TYPE",
          eventTypeId,
        },
      });
    }

    // ---------- MENU ITEM ----------
    if (type === "MENU_ITEM") {
      if (!menuItemId) {
        return sendResponse({
          success: false,
          message: "Menu item ID is required",
          status: 400,
          route: "POST /api/users/cart/add",
        });
      }

      const existingItem = await prisma.userCartItem.findFirst({
        where: { userId, menuItemId },
      });

      if (existingItem) {
        await prisma.userCartItem.update({
          where: { id: existingItem.id },
          data: {
            quantity: existingItem.quantity + quantity,
          },
        });
      } else {
        await prisma.userCartItem.create({
          data: {
            userId,
            type: "MENU_ITEM",
            menuItemId,
            quantity,
          },
        });
      }
    }

    return sendResponse({
      success: true,
      message: "Item added to cart",
      route: "POST /api/users/cart/add",
    });
  } catch (error) {
    return handlePrismaError(error, "POST /api/users/cart/add");
  }
}
