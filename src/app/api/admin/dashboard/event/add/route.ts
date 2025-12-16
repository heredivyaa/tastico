import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // 🔐 Admin check
    const auth = await getUserFromToken();
    if (!auth || auth.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = await req.json();
    const { name, price, description, image } = body;

    // ✅ Validation
    if (!name || price === undefined || price === null) {
      return NextResponse.json(
        { error: "Event name & price are required" },
        { status: 400 }
      );
    }

    if (isNaN(Number(price))) {
      return NextResponse.json(
        { error: "Price must be a number" },
        { status: 400 }
      );
    }

    // ✅ Prevent duplicate event names
    const exists = await prisma.eventType.findUnique({
      where: { name },
    });

    if (exists) {
      return NextResponse.json(
        { error: "Event type already exists" },
        { status: 400 }
      );
    }

    let imageId: string | null = null;

    // 🖼 Upload image if provided
    if (image) {
      const uploaded = await uploadImage(image, null);

      const createdImage = await prisma.image.create({
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });

      imageId = createdImage.id;
    }

    // 🚀 Create event type
    const eventType = await prisma.eventType.create({
      data: {
        name: name.trim(),
        price: Number(price),
        description: description?.trim() || null,

        // ✅ iconName SAME AS name
        iconName: name.trim(),

        imageId,
      },
      include: {
        image: true,
      },
    });

    return NextResponse.json(
      { success: true, eventType },
      { status: 201 }
    );
  } catch (err) {
    return handlePrismaError(err, "Event Create");
  }
}
