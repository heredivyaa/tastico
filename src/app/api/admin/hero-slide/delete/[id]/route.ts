import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import ImageKit from "imagekit";
import { requireAdmin } from "@/app/utils/auth";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function DELETE(_: Request, { params }: RouteContext) {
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
    const { id } = await params;

    await prisma.$transaction(async (tx) => {
      const slide = await tx.heroSlide.findUnique({
        where: { id },
        include: { image: true },
      });

      if (!slide) throw new Error("Slide not found");

      const deletedOrder = slide.order;

      // 1️⃣ Delete image from ImageKit
      if (slide.image?.fileId) {
        try {
          await imagekit.deleteFile(slide.image.fileId);
        } catch {
          console.warn("ImageKit delete failed (non-critical)");
        }
      }

      // 2️⃣ Delete slide
      await tx.heroSlide.delete({
        where: { id },
      });

      // 3️⃣ Delete image record
      await tx.image.delete({
        where: { id: slide.imageId },
      });

      // 4️⃣ Fix order
      await tx.heroSlide.updateMany({
        where: { order: { gt: deletedOrder } },
        data: { order: { decrement: 1 } },
      });
    });

    return NextResponse.json({ success: true });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}
