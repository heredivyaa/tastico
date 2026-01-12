// src/app/api/admin/dashboard/ingredient/active-ingredients/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    // =========================
    // AUTH (ADMIN ONLY)
    // =========================
    const authUser = await getUserFromToken();

    if (!authUser || authUser.role !== "ADMIN") {
      return sendResponse({
        success: false,
        status: 403,
        message: "Unauthorized",
        data: {},
      });
    }

    // =========================
    // FETCH ACTIVE INGREDIENTS
    // =========================
    const ingredients = await prisma.ingredient.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
      select: {
        id: true,
        name: true,
        baseUnit: true,
        baseWeight: true,
        price: true,
      },
    });

    // =========================
    // RESPONSE
    // =========================
    return sendResponse({
      success: true,
      status: 200,
      message: "Active ingredients fetched",
      data: ingredients,
    });

  } catch (error) {
    return handlePrismaError(error, "Fetch active ingredients failed");
  }
}
