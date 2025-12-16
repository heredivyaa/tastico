import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "City ID is required",
          data: {},
        },
        { status: 400 }
      );
    }

    const city = await prisma.city.findUnique({
      where: { id },
    });

    if (!city) {
      return NextResponse.json(
        {
          success: false,
          message: "City not found",
          data: {},
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "City fetched successfully",
        data: { city },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get City Route");
  }
}
