//api/admin/dashboard/partner/list/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET() {
  try {
    const isadmin = await isAdmin();
    if (!isadmin) {
      return sendResponse({
        success: false,
        message: "Access denied. Admins only.",
        status: 403,
      });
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
