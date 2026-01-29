import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(
  _req: Request,
  context: any
) {
  try {
    const { id } = await context.params;

    // ---------------- AUTH (OPTIONAL) ----------------
    const user = await getUserFromToken(); // can be null

    // ---------------- FETCH MENU ITEM ----------------
    const menu = await prisma.menuItem.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        weight: true,
        isVeg: true,
        description: true,
        price: true,

        image: { select: { url: true } },

        category: {
          select: { id: true, name: true },
        },

        cuisine: {
          select: { id: true, name: true },
        },

        categoryId: true,
        cuisineId: true,

        // ✅ INGREDIENTS
        ingredients: {
          select: {
            id: true,
            quantity: true,
            unit: true,
            ingredient: {
              select: {
                id: true,
                name: true,
                baseUnit: true,
                baseWeight: true,
                price: true,
                isActive: true,
              },
            },
          },
        },

        // 🛒 CART INFO (conditional)
        cartItems: user
          ? {
              where: {
                userId: user.id,
                type: "MENU_ITEM",
              },
              select: {
                quantity: true,
              },
            }
          : false,
      },
    });

    // ---------------- NOT FOUND ----------------
    if (!menu) {
      return sendResponse({
        success: false,
        status: 404,
        message: "Menu item not found",
        data: {},
      });
    }

    // ---------------- FORMAT CART DATA ----------------
    const cartItem = menu.cartItems?.[0];

    const formattedMenu = {
      ...menu,
      alreadyInCart: !!cartItem,
      cartQuantity: cartItem?.quantity ?? 0,
    };

    // ---------------- SUCCESS ----------------
    return sendResponse({
      success: true,
      status: 200,
      message: "Menu item fetched successfully",
      data: {
        item: formattedMenu,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Get Menu Item By ID");
  }
}
