import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const cuisines = await prisma.cuisine.findMany({
      include: { image: true },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ success: true, cuisines });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
