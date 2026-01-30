// src/app/api/admin/ingredient/list/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try{
     const authUser = await getUserFromToken();
  if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
    return sendResponse({ success:false,status:403,message:"Unauthorized",data:{} });
  }

  const ingredients = await prisma.ingredient.findMany({
    orderBy: { name: "asc" },
  });

  return sendResponse({
    success: true,
    status: 200,
    message: "Ingredient list",
    data: ingredients,
  });

  }catch(error){
    return handlePrismaError(error,'Ingredent Fetch error');
  }
}
