import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const city = await prisma.city.findUnique({
      where: { id },
    });

    // ---------------- NOT FOUND ----------------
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

    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        message: "City fetched successfully",
        data: {
          city,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get City By ID Route");
  }
}
