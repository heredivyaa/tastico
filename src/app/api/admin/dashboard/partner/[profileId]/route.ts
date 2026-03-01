// src/app/api/admin/dashboard/partner/[profileId]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";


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
    const isadmin = await isAdmin();
    if (!isadmin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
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

    // ---------------- MANUAL CITY RESOLUTION ----------------
    const allCityIds = Array.from(new Set(partner.addresses.map((a: any) => a.cityId)));
    const citiesResolved = await prisma.city.findMany({
      where: { id: { in: allCityIds } },
      select: { id: true, name: true, district: true, state: true },
    });
    const cityMap = Object.fromEntries(citiesResolved.map((c) => [c.id, c]));

    const formattedPartner = {
      ...partner,
      addresses: partner.addresses.map((addr: any) => ({
        ...addr,
        city: cityMap[addr.cityId] || null,
      })),
    };

    return NextResponse.json({
      success: true,
      message: "Partner profile fetched successfully",
      data: { partner: formattedPartner },
    });
  } catch (error) {
    return handlePrismaError(error, "Error Partner profileId route");
  }
}
