import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const categories = await prisma.menuCategory.findMany({
      include: { image: true },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          categories,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    return handlePrismaError(error,'Menu category list error: Route')
  }
}
