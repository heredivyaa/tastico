import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(
  req: Request,
  context:any
) {
  try {
    const { id } =await context.params;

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
      select: {
        id: true,
        name: true,
        state: true,
        district: true,
        image: true, // string or url
      },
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

    return sendResponse(
      {
        success: true,
        message: "City fetched successfully",
        data: { city },
        status: 200 
      },
    );
  } catch (error) {
    return handlePrismaError(error, "Get City Route");
  }
}
