// api/partner/profile/update/professional/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();

    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const {
      yearsOfExperience,
      expertise,
      serviceCategories,
      preferredLocations,
      skills,
    } = await req.json();

    // ---------------- FETCH PROFILE ----------------
    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!profile) {
      return NextResponse.json(
        { success: false, message: "Partner profile not found" },
        { status: 404 }
      );
    }

    // ---------------- UPDATE PROFILE & SKILLS (EMBEDDED) ----------------
    await prisma.partnerProfile.update({
      where: { id: profile.id },
      data: {
        yearsOfExperience,
        expertise,
        serviceCategories,
        preferredLocations,
        ...(Array.isArray(skills) && {
          skills: skills.map((skill: any) => ({
            category: skill.category,
            detail: skill.detail,
          })),
        }),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Professional profile updated successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "PARTNER PROFESSIONAL UPDATE ERROR:");
  }
}
