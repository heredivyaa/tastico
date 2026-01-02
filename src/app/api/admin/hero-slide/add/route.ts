import { requireAdmin } from "@/app/utils/auth";
import { uploadImage } from "@/app/utils/uploader";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function POST(req: Request) {
  try {
    await requireAdmin();

    const form = await req.formData();

    const title = form.get("title") as string;
    const subtitle = form.get("subtitle") as string | null;
    const imageFile = form.get("image") as File;

    if (!title || !imageFile) {
      return NextResponse.json(
        { error: "Title and image are required" },
        { status: 400 }
      );
    }

    // 1️⃣ Upload image
    const uploaded = await uploadImage(imageFile);

    // 2️⃣ Save image in DB
    const image = await prisma.image.create({
      data: {
        url: uploaded.url,
        fileId: uploaded.fileId,
      },
    });



    // 3️⃣ Get next order
    const maxOrder = await prisma.heroSlide.aggregate({
      _max: { order: true },
    });

    // 4️⃣ Create slide
    const slide = await prisma.heroSlide.create({
      data: {
        title,
        subtitle,
        imageId: image.id,
        order: (maxOrder._max.order ?? 0) + 1,
      },
    });

    return NextResponse.json({ success: true, slide });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}
