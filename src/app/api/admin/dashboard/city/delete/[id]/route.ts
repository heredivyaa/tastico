import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function DELETE(
  req: Request,
  context: any
) {
  try {
    // ---------------- AUTH CHECK ----------------
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied. Admins only.",
          data: {},
        },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    // ---------------- FETCH EXISTING CITY ----------------
    const existingCity = await prisma.city.findUnique({
      where: { id },
    });

    if (!existingCity) {
      return NextResponse.json(
        {
          success: false,
          message: "City not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- DELETE CITY ----------------
    await prisma.city.delete({
      where: { id },
    });
    
    // Attempt deleting image safely (optional, ignored if it fails due to ties)
    if (existingCity.imageId) {
      await prisma.image.delete({
        where: { id: existingCity.imageId },
      }).catch(() => {});
    }

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "City deleted successfully.",
        data: {},
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Delete City Route");
  }
}
