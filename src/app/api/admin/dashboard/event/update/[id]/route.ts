import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    // 🔐 Admin check
    const auth = await getUserFromToken();
    if (!auth || auth.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    // ✅ await params (Next.js 16)
    const { id } = await params;

    const body = await req.json();
    const { name, price, description, image } = body;
    console.log("Body:- ",body);

    // 🔎 Fetch existing event
    const existing = await prisma.eventType.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    // ✅ Validate price
    if (price !== undefined && isNaN(Number(price))) {
      return NextResponse.json(
        { error: "Price must be a number" },
        { status: 400 }
      );
    }

    let imageId = existing.imageId;

    // 🖼 ✅ ONLY upload if base64 image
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

    // 🚀 Update Event Type
    const finalName = name?.trim() ?? existing.name;

    const eventType = await prisma.eventType.update({
      where: { id },
      data: {
        name: finalName,
        price: price !== undefined ? Number(price) : existing.price,
        description:
          description !== undefined
            ? description?.trim() || null
            : existing.description,

        // ✅ iconName always mirrors name
        iconName: finalName,

        imageId,
      },
      include: { image: true },
    });

    return NextResponse.json({ success: true, eventType });
  } catch (err) {
    return handlePrismaError(err, "Event Update");
  }
}
