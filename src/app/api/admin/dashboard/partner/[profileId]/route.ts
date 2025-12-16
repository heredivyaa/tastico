// src/app/api/admin/dashboard/partner/[profileId]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _: Request,
  { params }: { params: { profileId: string } }
) {

  try {
    const {profileId}=await params;
    if(!profileId){
      return NextResponse.json({ error: "ProfileId not provided" }, { status: 401 });
    }


    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const partner = await prisma.partnerProfile.findUnique({
      where: { id:profileId },
      include: {
        user: true,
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
      return NextResponse.json({ error: "Partner not found" }, { status: 404 });
    }

    return NextResponse.json({ partner });

  } catch (error) {
    return handlePrismaError(error,"Error Partner profileId route");
  }
}
