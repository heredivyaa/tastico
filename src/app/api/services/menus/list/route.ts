import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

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

    return NextResponse.json({ menus });
  } catch (error) {
    console.error("Menu list error:", error);
    return NextResponse.json(
      { error: "Failed to load menus" },
      { status: 500 }
    );
  }
}
