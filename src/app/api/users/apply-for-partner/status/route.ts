import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getUserFromToken();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const profile = await prisma.partnerProfile.findUnique({
    where: { userId: user.id },
    include: {
      addresses: true,
      skills: true,
      documents: true,
      partnerRegistration: {
        include: { payment: true },
      },
    },
  });

  if (!profile) {
    return NextResponse.json({
      hasProfile: false,
    });
  }

  const hasDetails =
    profile.yearsOfExperience !== null &&
    profile.expertise !== null &&
    profile.serviceCategories.length > 0;

  const hasAddress = profile.addresses.length > 0;
  const hasSkills = profile.skills.length > 0;

  const docs = profile.documents;
  const hasKyc =
    !!docs?.aadhaarFrontId &&
    !!docs?.aadhaarBackId &&
    !!docs?.certificationImageId &&
    !!docs?.aadhaarNumber &&
    !!docs?.panNumber &&
    !!docs?.bankAccountNumber &&
    !!docs?.ifscCode;

  const hasPayment = profile.partnerRegistration?.payment?.status === "COMPLETED";

  return NextResponse.json({
    hasProfile: true,
    profileId: profile.id,
    hasDetails,
    hasAddress,
    hasSkills,
    hasKyc,
    hasPayment,
    isApproved: profile.isPartnerApproved,
  });
}
