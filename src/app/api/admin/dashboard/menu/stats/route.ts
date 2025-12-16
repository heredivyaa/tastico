import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(req: Request) {
  try {
    // 🔐 Admin auth check
    const authUser = await getUserFromToken();
    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, message: "Access denied" },
        { status: 403 }
      );
    }

    // 🔎 Read query params
    const { searchParams } = new URL(req.url);
    const cuisineId = searchParams.get("cuisineId");
    const categoryId = searchParams.get("categoryId");

    // 🔧 Build dynamic filter for menu items
    const menuWhere: any = {};

    if (cuisineId) menuWhere.cuisineId = cuisineId;
    if (categoryId) menuWhere.categoryId = categoryId;

    // 🚀 Parallel DB queries (fast)
    const [
      totalCuisines,
      totalCategories,
      totalMenuItems,
    ] = await Promise.all([
      prisma.cuisine.count(),
      prisma.menuCategory.count(),
      prisma.menuItem.count({ where: menuWhere }),
    ]);

    return NextResponse.json({
      success: true,
      totalCuisines,
      totalCategories,
      totalMenuItems,
    });
  } catch (error: any) {
    console.error("Menu stats error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to load menu stats",
      },
      { status: 500 }
    );
  }
}
