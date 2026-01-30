import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // ---------------- AUTH CHECK ----------------
        const isadmin = await isAdmin();
        if (!isadmin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
        }

    const slides = await prisma.heroSlide.findMany({
      include: { image: true },
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ slides });

  } catch (error: any) {
    return handlePrismaError(error, "Failed to fetch hero slides");
  }
}
