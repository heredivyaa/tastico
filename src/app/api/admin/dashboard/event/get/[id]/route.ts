import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

/**
 * GET /api/admin/dashboard/event/get/[id]
 * ✅ Compatible with Next.js 16 typed routes
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; 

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
      include: {
        image:{
          select: { url: true },
        }
      },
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
