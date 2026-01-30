import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // 🔐 Auth
    const user = await getUserFromToken();
    if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        { success: false, message: "Admin access only" },
        { status: 403 }
      );
    }

    const { menuItemId, ingredientId, quantity, unit } = await req.json();
    console.log(menuItemId,ingredientId,quantity,unit);

    if (!menuItemId || !ingredientId || !quantity || !unit) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Create (duplicate auto blocked by @@unique)
    const menuIngredient = await prisma.menuIngredient.create({
      data: {
        menuItemId,
        ingredientId,
        quantity,
        unit,
      },
      include: {
        ingredient: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Ingredient added to menu",
      data: menuIngredient,
    });
  } catch (error) {
    return handlePrismaError(error, "Failed to add ingredient");
  }
}
