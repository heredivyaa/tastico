import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const cityId = searchParams.get("cityId") || undefined;

    const partners = await prisma.partnerProfile.findMany({
      where: {
        isPartnerApproved: true,

        ...(cityId && {
          addresses: {
            some: { cityId },
          },
        }),
      },
      orderBy: {
        id: "desc",
      },
      select: {
        id: true,
        yearsOfExperience: true,
        serviceCategories: true,
        user: {
          select: {
            name: true,
            userImage: {
              select: { url: true },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Partners fetched successfully",
      data: {
        partners,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Error get partner list Route");
  }
}
