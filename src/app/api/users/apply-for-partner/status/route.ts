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
        success: true,
        message: "Partner profile not created yet",
        data: {
          hasProfile: false,
        },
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

    const hasPayment =
      profile.partnerRegistration?.payment?.status === "COMPLETED";

    return NextResponse.json({
      success: true,
      message: "Partner application status fetched successfully",
      data: {
        hasProfile: true,
        profileId: profile.id,
        steps: {
          detailsCompleted: hasDetails,
          addressCompleted: hasAddress,
          skillsCompleted: hasSkills,
          kycCompleted: hasKyc,
          paymentCompleted: hasPayment,
        },
        isApproved: profile.isPartnerApproved,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Get Apply-for-partner status Error");
  }
}
