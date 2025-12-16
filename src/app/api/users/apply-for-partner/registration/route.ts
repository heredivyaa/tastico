import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST() {
  try{
    const user = await getUserFromToken();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (user.role !== "CUSTOMER") {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  // Check existing partner profile
  const existingProfile = await prisma.partnerProfile.findUnique({
    where: { userId: user.id },
    include: {
      partnerRegistration: {
        include: {
          payment: true,
        },
      },
    },
  });

  /**
   * CASE 1: Profile exists + payment COMPLETED → block
   */
  if (
    existingProfile?.partnerRegistration?.payment?.status === "COMPLETED"
  ) {
    return NextResponse.json(
      { error: "Partner registration already completed" },
      { status: 400 }
    );
  }

  /**
   * CASE 2: Profile exists but payment NOT completed → reuse profile
   */
  if (existingProfile) {
    return NextResponse.json({
      profileId: existingProfile.id,
      resume: true,
      message: "Resume partner application",
    });
  }

  /**
   * CASE 3: Fresh application
   */
  const profile = await prisma.partnerProfile.create({
    data: {
      userId: user.id,
      serviceCategories: [],
    },
  });

  await prisma.partnerRegistration.create({
    data: {
      profileId: profile.id,
    },
  });

  return NextResponse.json({
    profileId: profile.id,
    resume: false,
    message: "Partner application started",
  });

  }catch(error){
    return handlePrismaError(error, "Apply-for-partner Registration Route");
  }
}
