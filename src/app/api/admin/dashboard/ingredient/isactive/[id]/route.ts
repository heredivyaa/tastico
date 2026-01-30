// src/app/api/admin/dashboard/ingredient/isactive/[id]/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PATCH(
  req: Request,
  context:any
) {
  try {
    const {id}=await context.params;

    // =========================
    // AUTH CHECK
    // =========================
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return sendResponse({
        success: false,
        status: 403,
        message: "Unauthorized",
        data: {},
      });
    }

    // =========================
    // FIND INGREDIENT
    // =========================
    const ingredient = await prisma.ingredient.findUnique({
      where: { id },
      select: { isActive: true },
    });

    if (!ingredient) {
      return sendResponse({
        success: false,
        status: 404,
        message: "Ingredient not found",
        data: {},
      });
    }

    // =========================
    // TOGGLE isActive
    // =========================
    const updated = await prisma.ingredient.update({
      where: { id },
      data: {
        isActive: !ingredient.isActive,
      },
    });

    return sendResponse({
      success: true,
      status: 200,
      message: `Ingredient ${
        updated.isActive ? "activated" : "deactivated"
      } successfully`,
      data: {},
    });
  } catch (error) {
    return handlePrismaError(error, "Toggle ingredient isActive failed");
  }
}
