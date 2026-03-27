import { requireAdmin } from "@/app/utils/auth";
import { sendResponse } from "@/app/utils/sendResponse";
import { uploadImage } from "@/app/utils/uploader";
import { isAdmin } from "@/lib/isAdmin";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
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
    const contentType = req.headers.get("content-type") || "";
    let title: string | undefined;
    let subtitle: string | null = null;
    let isActive: boolean | undefined;
    let newImage: File | null = null;
    
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      title = form.get("title") as string;
      subtitle = (form.get("subtitle") as string) || null;
      isActive = form.get("isActive") === "true";
      newImage = form.get("image") as File | null;
    } else {
      const body = await req.json();
      if (body.title !== undefined) title = body.title;
      if (body.subtitle !== undefined) subtitle = body.subtitle;
      if (body.isActive !== undefined) isActive = body.isActive;
    }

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
    if (newImage instanceof File && newImage.size > 0) {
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

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: message },
      { status: 400 }
    );
  }
}
