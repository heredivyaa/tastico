import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {
    const {id}=await params;

    const menu = await prisma.menuItem.findUnique({
      where: { id: id },
      select: {
        id: true,
        name: true,
        weight:true,
        description: true,
        price: true,
        image: { select: { url: true } },
        category: { select: { name: true } },
        cuisine: { select: { name: true } },
      },
    });

    if (!menu) {
      return NextResponse.json(
        { error: "Menu not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(menu);
  } catch (error) {
   return handlePrismaError(error,'Error Service menu get by route');
  }
}
