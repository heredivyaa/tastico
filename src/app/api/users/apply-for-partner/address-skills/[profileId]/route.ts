import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ profileId: string }>;
};

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { addresses, skills } = await req.json();
    const { profileId } = await params;

    if (!profileId) {
      return NextResponse.json(
        { error: "Profile ID missing" },
        { status: 400 }
      );
    }

    // 🔑 SANITIZE ADDRESSES
    const cleanAddresses = addresses.map((a: any) => ({
      type: a.type,
      line1: a.line1,
      line2: a.line2 || null,
      pinCode: Number(a.pinCode), // 👈 convert to number
      cityId: a.cityId,
      profileId: profileId,
    }));

    // Validate pinCode
    for (const a of cleanAddresses) {
      if (Number.isNaN(a.pinCode)) {
        return NextResponse.json(
          { error: "Invalid pinCode" },
          { status: 400 }
        );
      }
    }

    const cleanSkills = skills.map((s: any) => ({
      category: s.category,
      detail: s.detail || null,
      profileId: profileId,
    }));

    await prisma.$transaction([
      prisma.partnerAddress.deleteMany({
        where: { profileId: profileId },
      }),
      prisma.partnerSkill.deleteMany({
        where: { profileId: profileId },
      }),
      prisma.partnerAddress.createMany({
        data: cleanAddresses,
      }),
      prisma.partnerSkill.createMany({
        data: cleanSkills,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    return handlePrismaError(error, "Error Skill && Details Route");
  }
}
