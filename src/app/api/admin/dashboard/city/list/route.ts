import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const cities = await prisma.city.findMany({
      select: {
        id: true,
        name: true,
        district: true,
        state: true,
        image: true, // include image relation
      },
      orderBy: [
        { state: "asc" },
        { district: "asc" },
        { name: "asc" },
      ],
    });

    return NextResponse.json(
      {
        success: true,
        message: "Cities fetched successfully",
        data: {
          cities,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get All City Route");
  }
}
