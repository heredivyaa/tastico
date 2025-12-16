// src/app/api/services/overview/route.ts
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const slides = await prisma.heroSlide.findMany({
    where: { isActive: true },
    include: { image: true },
    orderBy: { order: "asc" },
  });

  return NextResponse.json({ slides });
}
