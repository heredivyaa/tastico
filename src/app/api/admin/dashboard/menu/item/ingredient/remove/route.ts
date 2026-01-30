import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function DELETE(req: Request) {
  try {
    // 🔐 Auth
    const user = await getUserFromToken();
    if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        { success: false, message: "Admin access only" },
        { status: 403 }
      );
    }

    const { menuItemId, ingredientId } = await req.json();

    if (!menuItemId || !ingredientId) {
      return NextResponse.json(
        { success: false, message: "menuItemId & ingredientId required" },
        { status: 400 }
      );
    }

    await prisma.menuIngredient.delete({
      where: {
        menuItemId_ingredientId: {
          menuItemId,
          ingredientId,
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Ingredient removed from menu",
    });
  } catch (error) {
    return handlePrismaError(error, "Failed to remove ingredient");
  }
}
