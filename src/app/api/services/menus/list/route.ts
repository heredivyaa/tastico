import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const categoryId = searchParams.get("categoryId") || undefined;
    const cuisineId = searchParams.get("cuisineId") || undefined;

    const menus = await prisma.menuItem.findMany({
      where: {
        ...(categoryId && { categoryId }),
        ...(cuisineId && { cuisineId }),
      },
      select: {
        id: true,
        name: true,
        price: true,
        image: { select: { url: true } },
        category: { select: { name: true } },
        cuisine: { select: { name: true } },
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          menus,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error,"Menu list error:")
  }
}
