import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/app/utils/uploader";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ correct typing
) {
  try {
    // ---------------- AUTH CHECK ----------------
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin access only",
          data: {},
        },
        { status: 403 }
      );
    }

    // ---------------- PARAMS ----------------
    const { id } = await params; // ✅ MUST await

    // ---------------- BODY ----------------
    const { name, image } = await req.json();

    // ---------------- FETCH EXISTING ----------------
    const existing = await prisma.menuCategory.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Category not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId = existing.imageId;

    if (image && image.startsWith("data:image")) {
      const uploaded = await uploadImage(
        image,
        existing.image?.fileId ?? null
      );

      if (existing.imageId) {
        await prisma.image.update({
          where: { id: existing.imageId },
          data: {
            url: uploaded.url,
            fileId: uploaded.fileId,
          },
        });
      } else {
        const newImage = await prisma.image.create({
          data: {
            url: uploaded.url,
            fileId: uploaded.fileId,
          },
        });
        imageId = newImage.id;
      }
    }

    // ---------------- UPDATE ----------------
    const updatedCategory = await prisma.menuCategory.update({
      where: { id },
      data: {
        name: name ?? existing.name,
        imageId,
      },
      include: { image: true },
    });

    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Menu category updated successfully",
        data: {
          category: updatedCategory,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Update Menu Category Route");
  }
}
