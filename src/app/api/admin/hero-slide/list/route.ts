import { requireAdmin } from "@/app/utils/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await requireAdmin();

    const slides = await prisma.heroSlide.findMany({
      include: { image: true },
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ slides });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}
