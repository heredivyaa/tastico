import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ profileId: string }> }
) {
  try {
    const { profileId } = await params; // ✅ REQUIRED

    const partner = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
    });

    if (!partner) {
      return NextResponse.json(
        {
          success: false,
          message: "Partner not found",
          data: {},
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Partner fetched successfully",
        data: { partner },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Get Partner By ID Route");
  }
}
