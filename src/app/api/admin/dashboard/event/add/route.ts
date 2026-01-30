import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // ---------------- AUTH CHECK ----------------
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied. Admins only.",
          data: {},
        },
        { status: 403 }
      );
    }

    // ---------------- REQUEST BODY ----------------
    const { name, price, description, image } = await req.json();

    // ---------------- VALIDATION ----------------
    if (!name || price === undefined || price === null) {
      return NextResponse.json(
        {
          success: false,
          message: "Event name and price are required.",
          data: {},
        },
        { status: 400 }
      );
    }

    if (isNaN(Number(price))) {
      return NextResponse.json(
        {
          success: false,
          message: "Price must be a valid number.",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- DUPLICATE CHECK ----------------
    const exists = await prisma.eventType.findUnique({
      where: { name },
    });

    if (exists) {
      return NextResponse.json(
        {
          success: false,
          message: "Event type already exists.",
          data: {},
        },
        { status: 409 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId: string | null = null;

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

    // ---------------- CREATE EVENT TYPE ----------------
    const eventType = await prisma.eventType.create({
      data: {
        name: name.trim(),
        price: Number(price),
        description: description?.trim() || null,

        // iconName intentionally mirrors name
        iconName: name.trim(),

        imageId,
      },
      include: {
        image: true,
      },
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Event type created successfully.",
        data: {
          eventType,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "Event Create Route");
  }
}
