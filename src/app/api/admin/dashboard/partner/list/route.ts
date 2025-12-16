//api/admin/dashboard/partner/list/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const admin = await getUserFromToken();

    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const partners = await prisma.partnerProfile.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        partnerRegistration: {
          include: {
            payment: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      partners,
    });
  } catch (error) {
    return handlePrismaError(error, "Admin Partner List Route");
  }
}
