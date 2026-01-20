// src/app/api/admin/dashboard/partner/[profileId]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";


export async function GET(
  _: Request,
  { params }: { params: Promise<{ profileId: string }> }
) {
  try {
    const { profileId } = await params;

    if (!profileId) {
      return NextResponse.json(
        {
          success: false,
          message: "ProfileId not provided",
          data: null,
        },
        { status: 400 }
      );
    }

    // auth check
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
          data: null,
        },
        { status: 401 }
      );
    }

    const partner = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            createdAt: true,

            // relations
            userImage: true,
          },
        },
        documents: {
          include: {
            aadhaarFront: true,
            aadhaarBack: true,
            certificationImage: true,
          },
        },
        addresses: { include: { city: true } },
        skills: true,
        partnerRegistration: { include: { payment: true } },
      },
    });


    if (!partner) {
      return NextResponse.json(
        {
          success: false,
          message: "Partner not found",
          data: null,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Partner profile fetched successfully",
      data: { partner },
    });
  } catch (error) {
    return handlePrismaError(error, "Error Partner profileId route");
  }
}
