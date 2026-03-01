import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
          data: null,
        },
        { status: 401 }
      );
    }

    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: {
        documents: {
          include: {
            aadhaarFront: true,
            aadhaarBack: true,
            certificationImage: true,
          },
        },
        partnerRegistration: { include: { payment: true } },
      },
    });

    if (!profile) {
      return NextResponse.json({
        success: true,
        message: "Partner profile not found",
        data: {
          profile: null,
        },
      });
    }

    // ---------------- MANUAL CITY RESOLUTION ----------------
    const allCityIds = Array.from(new Set(profile.addresses.map((a: any) => a.cityId)));
    const citiesResolved = await prisma.city.findMany({
      where: { id: { in: allCityIds } },
      select: { id: true, name: true, district: true, state: true },
    });
    const cityMap = Object.fromEntries(citiesResolved.map((c) => [c.id, c]));

    const formattedProfile = {
      ...profile,
      addresses: profile.addresses.map((addr: any) => ({
        ...addr,
        city: cityMap[addr.cityId] || null,
      })),
    };

    return NextResponse.json({
      success: true,
      message: "Partner profile preview fetched successfully",
      data: {
        profile: formattedProfile,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Apply-for-partner Preview Route");
  }
}
