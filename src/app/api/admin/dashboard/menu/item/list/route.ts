import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.menuItem.findMany({
      include: {
        category: true,
        cuisine: true,
        author: { select: { id: true, name: true, email: true } },
        image: true,
        priceHistory: {
          orderBy: { effectiveAt: "desc" },
          take: 5,
        },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ success: true, items });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
