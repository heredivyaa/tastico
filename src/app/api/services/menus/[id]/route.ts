import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(
  _req: Request,
  context: any
) {
  try {
    const { id } =await context.params;

    // ---------------- FETCH MENU ITEM WITH INGREDIENTS ----------------
    const menu = await prisma.menuItem.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        weight: true,
        isVeg: true,
        description: true,
        price: true,
        image: {
          select: { url: true },
        },
        category: {
          select: {
            id: true,
            name: true,
          },
        },
        cuisine: {
          select: {
            id: true,
            name: true,
          },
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

    // ---------------- SUCCESS ----------------
    return sendResponse({
      success: true,
      status: 200,
      message: "Menu item fetched successfully",
      data: {
        item: menu,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Get Menu Item By ID");
  }
}
