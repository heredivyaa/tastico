import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _req: Request,
  context: any
) {
  try {
    const { id } =await context.params;

    // ---------------- FETCH MENU ITEM ----------------
    const menu = await prisma.menuItem.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        weight: true,
        isVeg:true,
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
      },
    });

    // ---------------- NOT FOUND ----------------
    if (!menu) {
      return NextResponse.json(
        {
          success: false,
          message: "Menu item not found",
        },
        { status: 404 }
      );
    }

    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        data: {
          item: menu,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get Menu Item By ID");
  }
}
