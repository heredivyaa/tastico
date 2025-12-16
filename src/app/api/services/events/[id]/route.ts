import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  _: Request,
  { params }: { params: { id?: string } }
) {
  try {
    const {id }= await params;

    if (!id) {
      return NextResponse.json(
        { error: "Event ID required" },
        { status: 400 }
      );
    }

    const event = await prisma.eventType.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        image: {
          select: { url: true },
        },
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(event);
  } catch (error) {
    console.error("Event detail error:", error);
    return NextResponse.json(
      { error: "Failed to load event" },
      { status: 500 }
    );
  }
}
