// src/app/api/admin/dashboard/ingredient/add/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    const authUser = await getUserFromToken();
    if (!authUser ||(authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return sendResponse({ success:false,status:403,message:"Unauthorized",data:{} });
    }

    const body = await req.json();
    const { name, baseUnit, baseWeight, price } = body;

    const ingredient = await prisma.ingredient.create({
      data: { name, baseUnit, baseWeight, price },
    });

    return sendResponse({
      success: true,
      status: 201,
      message: "Ingredient added",
      data: ingredient,
    });

  } catch (error) {
    return handlePrismaError(error, "Add ingredient failed");
  }
}
