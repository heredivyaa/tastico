import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";


export async function GET(req: Request, { params }: any) {
  try {

    const city = await prisma.city.findUnique({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, city });
  } catch (error: any) {
    return handlePrismaError(error, "get city by id Route");
  }
}
