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

    const { name, image, iconName } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    let imageId = null;

    if (image) {
      const uploaded = await uploadImage(image, null);
      const img = await prisma.image.create({
        data: { url: uploaded.url, fileId: uploaded.fileId },
      });

      imageId = img.id;
    }

    const cuisine = await prisma.cuisine.create({
      data: { name, iconName, imageId },
      include: { image: true },
    });

    return NextResponse.json({ success: true, cuisine });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
