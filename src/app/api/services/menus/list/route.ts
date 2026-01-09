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
    const search = searchParams.get("search") || "";

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 12);
     
    const skip = (page - 1) * limit;

    // ---------------- WHERE CLAUSE ----------------
    const whereClause: any = {
      ...(categoryId && { categoryId }),
      ...(cuisineId && { cuisineId }),
    };

    // 🔍 SEARCH (name + description)
    if (search) {
      whereClause.OR = [
        {
          name: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: search,
            mode: "insensitive",
          },
        },
      ];
    }

    // ---------------- QUERY ----------------
    const [menus, total] = await Promise.all([
      prisma.menuItem.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { name: "asc" },

        select: {
          id: true,
          name: true,
          price: true,
          isVeg:true,
          image: { select: { url: true } },
          category: { select: { name: true } },
          cuisine: { select: { name: true } },

          cartItems: user
            ? {
                where: {
                  userId: user.id,
                  type: "MENU_ITEM",
                },
                select: { quantity: true },
              }
            : false,
        },
      }),

      prisma.menuItem.count({
        where: whereClause,
      }),
    ]);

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
        isVeg:menu.isVeg,
        // 🛒 CART FLAGS
        alreadyInCart: !!cartItem,
        cartQuantity: cartItem?.quantity ?? 0,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        menus: formattedMenus,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Menu list error:");
  }
}
