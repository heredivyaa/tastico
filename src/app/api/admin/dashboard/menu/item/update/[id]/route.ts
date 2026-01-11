import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ Next 15+
) {
  try {
    // ---------------- AUTH CHECK ----------------
    const authUser = await getUserFromToken();
    if (!authUser || authUser.role !== "ADMIN") {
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
    const { id } = await params; // ✅ must await

    // ---------------- BODY ----------------
    const {
      name,
      description,
      price,
      weight,
      categoryId,
      cuisineId,
      image,
      isVeg
    } = await req.json();

    // ---------------- FETCH EXISTING ----------------
    const existing = await prisma.menuItem.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Menu item not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- PRICE VALIDATION ----------------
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

    // ---------------- PRICE HISTORY ----------------
    if (price !== undefined && Number(price) !== existing.price) {
      await prisma.menuItemPriceHistory.create({
        data: {
          menuItemId: id,
          price: Number(price),
        },
      });
    }

    // ---------------- UPDATE MENU ITEM ----------------
    const updatedMenuItem = await prisma.menuItem.update({
      where: { id },
      data: {
        name: name ?? existing.name,
        description:
          description !== undefined
            ? description?.trim() || null
            : existing.description,
        price: price !== undefined ? Number(price) : existing.price,
        weight: weight ?? existing.weight,
        categoryId: categoryId ?? existing.categoryId,
        cuisineId: cuisineId ?? existing.cuisineId,
        isVeg: isVeg ?? existing.isVeg, // ✅ ADD
        // author stays unchanged
        authorId: existing.authorId,

        imageId,
      },
      include: { image: true },
    });

    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Menu item updated successfully",
        data: {
          menuItem: updatedMenuItem,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Update Menu Item Route");
  }
}
