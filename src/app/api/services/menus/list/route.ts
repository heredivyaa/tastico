import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken(); // can be null

    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get("categoryId") || undefined;
    const cuisineId = searchParams.get("cuisineId") || undefined;

    const menus = await prisma.menuItem.findMany({
      where: {
        ...(categoryId && { categoryId }),
        ...(cuisineId && { cuisineId }),
      },

      orderBy: {
        name: "asc",
      },

      select: {
        // ---------------- BASIC ----------------
        id: true,
        name: true,
        price: true,

        image: {
          select: { url: true },
        },

        category: {
          select: { name: true },
        },

        cuisine: {
          select: { name: true },
        },

        // ---------------- CART (🔥 SIMPLE & FAST) ----------------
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

    // ---------------- FORMAT RESPONSE ----------------
    const formattedMenus = menus.map((menu) => {
      const cartItem = menu.cartItems?.[0];

      return {
        id: menu.id,
        name: menu.name,
        price: menu.price,
        image: menu.image,
        category: menu.category,
        cuisine: menu.cuisine,

        // 🔥 CART FLAGS
        alreadyInCart: !!cartItem,
        cartQuantity: cartItem?.quantity ?? 0,
      };
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          menus: formattedMenus,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Menu list error:");
  }
}
