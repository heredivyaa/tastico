import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const menuItems = await prisma.menuItem.findMany({
      include: {
        category: true,
        cuisine: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        image: true,
        priceHistory: {
          orderBy: { effectiveAt: "desc" },
          take: 5,
        },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Menu items fetched successfully",
        data: {
          menuItems,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get Menu Item List Route");
  }
}
