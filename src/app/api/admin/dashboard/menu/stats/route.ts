import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(req: Request) {
  try {
    // ---------------- AUTH CHECK ----------------
    const admin = await isAdmin();
        if (!admin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
        }

    // ---------------- QUERY PARAMS ----------------
    const { searchParams } = new URL(req.url);
    const cuisineId = searchParams.get("cuisineId");
    const categoryId = searchParams.get("categoryId");

    // ---------------- FILTER ----------------
    const where: any = {};
    if (cuisineId) where.cuisineId = cuisineId;
    if (categoryId) where.categoryId = categoryId;

    // ---------------- PARALLEL QUERIES ----------------
    const [
      totalCuisines,
      totalCategories,
      totalMenuItems,
    ] = await Promise.all([
      prisma.cuisine.count(),
      prisma.menuCategory.count(),
      prisma.menuItem.count({ where }),
    ]);

    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Menu stats fetched successfully",
        data: {
          totalCuisines,
          totalCategories,
          totalMenuItems,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get Menu Stats Route");
  }
}
