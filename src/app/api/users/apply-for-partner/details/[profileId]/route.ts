import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: Request,
  context: { params: Promise<{ profileId: string }> }
) {
  try {
    // ✅ MUST AWAIT params in Next.js 15+
    const { profileId } = await context.params;

    // ===============================
    // VALIDATE PARAM
    // ===============================
    if (!profileId) {
      return NextResponse.json(
        { error: "Profile ID missing in URL" },
        { status: 400 }
      );
    }

    // ===============================
    // AUTH
    // ===============================
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ===============================
    // BODY
    // ===============================
    const {
      yearsOfExperience,
      expertise,
      serviceCategories,
      preferredLocations,
    } = await req.json();

    // ===============================
    // VALIDATION
    // ===============================
    if (
      !yearsOfExperience ||
      Number(yearsOfExperience) <= 0 ||
      !expertise ||
      !Array.isArray(serviceCategories) ||
      serviceCategories.length === 0
    ) {
      return NextResponse.json(
        { error: "Invalid or incomplete details" },
        { status: 400 }
      );
    }

    // ===============================
    // VERIFY OWNERSHIP
    // ===============================
    const profile = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
      select: { userId: true },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "Partner profile not found" },
        { status: 404 }
      );
    }

    if (profile.userId !== user.id) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    // ===============================
    // UPDATE PARTNER PROFILE
    // ===============================
    const updatedProfile = await prisma.partnerProfile.update({
      where: { id: profileId },
      data: {
        yearsOfExperience: Number(yearsOfExperience),
        expertise: expertise.trim(),
        serviceCategories,
        preferredLocations: preferredLocations ?? [],
      },
    });

    // ===============================
    // RESPONSE
    // ===============================
    return NextResponse.json({
      success: true,
      message: "Partner details updated successfully",
      profile: updatedProfile,
    });

  } catch (error) {
    return handlePrismaError(error, "Update Partner Profile Route");
  }
}
