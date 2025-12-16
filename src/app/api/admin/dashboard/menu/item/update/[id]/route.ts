import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(req: Request, { params }: any) {
  try {
    const { id } = params;
    const authUser = await getUserFromToken();

    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    const body = await req.json();

    const existing = await prisma.menuItem.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 });
    }

    let imageId = existing.imageId;

    // ------------------------
    // Handle Image Update
    // ------------------------
    if (body.image) {
      const uploaded = await uploadImage(body.image, existing.image?.fileId ?? null);

      if (existing.imageId) {
        await prisma.image.update({
          where: { id: existing.imageId },
          data: { url: uploaded.url, fileId: uploaded.fileId },
        });
      } else {
        const newImage = await prisma.image.create({
          data: { url: uploaded.url, fileId: uploaded.fileId },
        });
        imageId = newImage.id;
      }
    }

    // ------------------------
    // Price Change → Add Price History
    // ------------------------
    if (body.price && body.price !== existing.price) {
      await prisma.menuItemPriceHistory.create({
        data: { menuItemId: id, price: body.price },
      });
    }

    // ------------------------
    // Update Menu Item
    // ------------------------
    const updated = await prisma.menuItem.update({
      where: { id },
      data: {
        name: body.name ?? existing.name,
        description: body.description ?? existing.description,
        price: body.price ?? existing.price,
        weight: body.weight ?? existing.weight,
        categoryId: body.categoryId ?? existing.categoryId,
        cuisineId: body.cuisineId ?? existing.cuisineId,

        // Removed partnerId (no longer in model)
        authorId: existing.authorId, // keeps original author

        imageId,
      },
      include: { image: true },
    });

    return NextResponse.json({ success: true, updated });

  } catch (err) {
    return handlePrismaError(err, "Update Menu Item");
  }
}
