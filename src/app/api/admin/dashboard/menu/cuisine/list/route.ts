import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const cuisines = await prisma.cuisine.findMany({
      include: { image: true },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          cuisines,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    return handlePrismaError(error,"List cuisines error:")
  }
}
