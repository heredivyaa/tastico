import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Event ID is required",
          data: {},
        },
        { status: 400 }
      );
    }

    const event = await prisma.eventType.findUnique({
      where: { id },
    });

    if (!event) {
      return NextResponse.json(
        {
          success: false,
          message: "Event not found",
          data: {},
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Event fetched successfully",
        data: { event },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get Event By ID Route");
  }
}
