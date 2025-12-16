import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const eventTypes = await prisma.eventType.findMany({
      include: { image: true },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Event types fetched successfully",
        data: {
          eventTypes,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get Event Type List Route");
  }
}
