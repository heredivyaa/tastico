import { requireAdmin } from "@/app/utils/auth";
import { uploadImage } from "@/app/utils/uploader";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";




type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    await requireAdmin();

     // ✅ await params (Next.js 16)
    const { id } = await params;
    const form = await req.formData();

    const title = form.get("title") as string;
    const subtitle = form.get("subtitle") as string | null;
    const isActive = form.get("isActive") === "true";
    const newImage = form.get("image") as File | null;

    const slide = await prisma.heroSlide.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!slide) {
      return NextResponse.json(
        { error: "Slide not found" },
        { status: 404 }
      );
    }

    let imageId = slide.imageId;

    // 🔁 Replace image if new provided
    if (newImage) {
      const uploaded = await uploadImage(
        newImage,
        slide.image.fileId
      );

      await prisma.image.update({
        where: { id: slide.imageId },
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });
    }

    const updated = await prisma.heroSlide.update({
      where: { id },
      data: {
        title,
        subtitle,
        isActive,
      },
    });

    return NextResponse.json({ success: true, slide: updated });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}
