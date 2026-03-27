import { requireAdmin } from "@/app/utils/auth";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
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

    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { error: "Hero slide ID is required" },
        { status: 400 }
      );
    }

    const slide = await prisma.heroSlide.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!slide) {
      return NextResponse.json(
        { error: "Hero slide not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ slide,message:"Hero slide fetched successfully",success:true  });
  } catch (error: any) {
    return handlePrismaError(error, "Failed to fetch hero slide");
  }
}
