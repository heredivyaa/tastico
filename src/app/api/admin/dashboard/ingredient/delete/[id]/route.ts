// src/app/api/admin/dashboard/ingredient/delete/[id]/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function DELETE(
  req: Request,
  context:any
) {
  try {
    const {id}=await context.params;
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return sendResponse({
        success: false,
        status: 403,
        message: "Unauthorized",
        data: {},
      });
    }

    const ingredient = await prisma.ingredient.findUnique({
      where: { id: id },
      include: {
        menuIngredients: true,
        bookingIngredients: true,
      },
    });

    if (!ingredient) {
      return sendResponse({
        success: false,
        status: 404,
        message: "Ingredient not found",
        data: {},
      });
    }

    if (
      ingredient.menuIngredients.length > 0 ||
      ingredient.bookingIngredients.length > 0
    ) {
      return sendResponse({
        success: false,
        status: 400,
        message:
          "Ingredient is already used in menu or booking and cannot be deleted",
        data: {},
      });
    }

    await prisma.ingredient.delete({
      where: { id: id },
    });

    return sendResponse({
      success: true,
      status: 200,
      message: "Ingredient permanently deleted",
      data: {},
    });
  } catch (error) {
    return handlePrismaError(error, "Permanent delete ingredient failed");
  }
}
