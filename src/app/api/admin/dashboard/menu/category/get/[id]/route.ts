import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  req: Request,
  context: any
) {
  try {
    const { id } = await context.params;

    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- FETCH CATEGORY ----------------
    const category = await prisma.menuCategory.findUnique({
      where: { id },
      include: {
        image: true, // if image is a relation
      },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 }
      );
    }

    // ---------------- RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        data: {
          category,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(
      error,
      "Get Category by Id route"
    );
  }
}
