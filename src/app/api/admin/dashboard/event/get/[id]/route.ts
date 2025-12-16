import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

/**
 * GET /api/admin/dashboard/partner/[profileId]
 * Next.js 16 App Router
 */
export async function GET(
  _req: Request,
  { params }: { params: { profileId: string } }
) {
  try {
    const { profileId } = params; // ✅ NO await

    if (!profileId) {
      return NextResponse.json(
        {
          success: false,
          message: "Profile ID is required",
          data: {},
        },
        { status: 400 }
      );
    }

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
