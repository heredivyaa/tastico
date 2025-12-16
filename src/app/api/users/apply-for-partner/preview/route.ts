import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: {
        addresses: { include: { city: true } },
        skills: true,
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

    return NextResponse.json({ profile });
  } catch (error) {
    return handlePrismaError(error, "Apply-for-partner Preview Route");
  }
}
