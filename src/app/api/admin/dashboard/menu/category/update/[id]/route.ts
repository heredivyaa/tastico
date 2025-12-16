import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/app/utils/uploader";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function PUT(req: Request, { params }: any) {
  try {
    const { id } = params;
    const authUser = await getUserFromToken();

    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Admin only" }, { status: 403 });
    }

    const body = await req.json();

    const existing = await prisma.menuCategory.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    let imageId = existing.imageId;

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

    const updated = await prisma.menuCategory.update({
      where: { id },
      data: {
        name: body.name ?? existing.name,
        imageId,
      },
      include: { image: true },
    });

    return NextResponse.json({ success: true, updated });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
