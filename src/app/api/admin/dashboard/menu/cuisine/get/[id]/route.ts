import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  req: Request,
  context: any
) {
  try {
    const { id } =await context.params;

    // ---------------- AUTH ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- FETCH CUISINE ----------------
    const cuisine = await prisma.cuisine.findUnique({
      where: { id },
      include: {
        image: true, // if image is a relation
      },
    });

    if (!cuisine) {
      return NextResponse.json(
        { error: "Cuisine not found" },
        { status: 404 }
      );
    }

    // ---------------- RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        data:{cuisine:cuisine},
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error,'Get Cuisine by Id route');
  }
}
