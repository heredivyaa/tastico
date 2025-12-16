import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const events = await prisma.eventType.findMany({
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        image: {
          select: { url: true },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json({ events });
  } catch (error) {
    console.error("Event list error:", error);
    return NextResponse.json(
      { error: "Failed to load events" },
      { status: 500 }
    );
  }
}
