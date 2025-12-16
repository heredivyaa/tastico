import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";

export async function POST(req: Request) {
  try {
    const authUser = await getUserFromToken();
    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Admin only" }, { status: 403 });
    }

    const { name, image } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    let imageId = null;

    if (image) {
      const uploaded = await uploadImage(image, null);
      const imageRecord = await prisma.image.create({
        data: { url: uploaded.url, fileId: uploaded.fileId },
      });

      imageId = imageRecord.id;
    }

    const category = await prisma.menuCategory.create({
      data: { name, imageId },
      include: { image: true },
    });

    return NextResponse.json({ success: true, category });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
