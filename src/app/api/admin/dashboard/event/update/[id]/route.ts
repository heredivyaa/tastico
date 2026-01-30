import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ CORRECT typing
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

    // ---------------- PARAMS ----------------
    const { id } = await params; // ✅ MUST await in Next 15+

    // ---------------- BODY ----------------
    const { name, price, description, image } = await req.json();

    // ---------------- FETCH EXISTING ----------------
    const existing = await prisma.eventType.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Event type not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- VALIDATION ----------------
    if (price !== undefined && isNaN(Number(price))) {
      return NextResponse.json(
        {
          success: false,
          message: "Price must be a valid number",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId = existing.imageId;

    // upload ONLY if base64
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
    const finalName = name?.trim() ?? existing.name;

    const eventType = await prisma.eventType.update({
      where: { id },
      data: {
        name: finalName,
        price: price !== undefined ? Number(price) : existing.price,
        description:
          description !== undefined
            ? description?.trim() || null
            : existing.description,

        // iconName mirrors name
        iconName: finalName,

        imageId,
      },
      include: { image: true },
    });

    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Event type updated successfully",
        data: {
          eventType,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Event Update Route");
  }
}
