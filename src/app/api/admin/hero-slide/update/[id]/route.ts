import { requireAdmin } from "@/app/utils/auth";
import { sendResponse } from "@/app/utils/sendResponse";
import { uploadImage } from "@/app/utils/uploader";
import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function PUT(req: Request, context: any) {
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

     // ✅ await params (Next.js 16)
    const { id } = await context.params;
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
    const isNewFile = newImage instanceof File && newImage.size > 0;
    
    if (isNewFile) {
      console.log(`Uploading new image for slide ${id}:`, newImage.name, newImage.type, newImage.size);
      const uploaded = await uploadImage(
        newImage,
        slide.image?.fileId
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
