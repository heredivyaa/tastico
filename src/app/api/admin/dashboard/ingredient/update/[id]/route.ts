// src/app/api/admin/dashboard/ingredient/update/[id]/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: Request,
  context:any
) {
  try {
    const {id}=await context.params;
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return sendResponse({ success:false,status:403,message:"Unauthorized",data:{} });
    }

    const body = await req.json();

    const ingredient = await prisma.ingredient.update({
      where: { id: id },
      data: body,
    });

    return sendResponse({
      success: true,
      status: 200,
      message: "Ingredient updated",
      data: ingredient,
    });

  } catch (error) {
    return handlePrismaError(error, "Update ingredient failed");
  }
}
