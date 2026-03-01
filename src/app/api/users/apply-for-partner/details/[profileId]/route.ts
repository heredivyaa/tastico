import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: Request,
  context: any
) {
  try {
    const { profileId } = await context.params;

    const user = await getUserFromToken();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const {
      yearsOfExperience,
      expertise,
      serviceCategories,
      preferredLocations,
      addresses,
      skills,
    } = await req.json();

    if (
      !yearsOfExperience ||
      !expertise ||
      !serviceCategories?.length ||
      !addresses?.length ||
      !skills?.length
    ) {
      return NextResponse.json(
        { error: "Invalid data" },
        { status: 400 }
      );
    }

    const profile = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
    });

    if (!profile || profile.userId !== user.id)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    await prisma.partnerProfile.update({
      where: { id: profileId },
      data: {
        yearsOfExperience,
        expertise,
        serviceCategories,
        preferredLocations: preferredLocations ?? [],
        addresses: addresses.map((a: any) => ({
          type: a.type,
          line1: a.line1,
          line2: a.line2,
          pinCode: Number(a.pinCode),
          cityId: a.cityId,
        })),
        skills: skills.map((s: any) => ({
          category: s.category,
          detail: s.detail,
        })),
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return handlePrismaError(error, "Partner Details Route");
  }
}
