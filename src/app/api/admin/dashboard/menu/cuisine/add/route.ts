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
          message: "Admin access only",
          data: {},
        },
        { status: 403 }
      );
    }

    // ---------------- REQUEST BODY ----------------
    const { name, image, iconName } = await req.json();

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          message: "Cuisine name is required",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId: string | null = null;

    if (image && image.startsWith("data:image")) {
      const uploaded = await uploadImage(image, null);

      const img = await prisma.image.create({
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });

      imageId = img.id;
    }

    // ---------------- CREATE CUISINE ----------------
    const cuisine = await prisma.cuisine.create({
      data: {
        name: name.trim(),
        iconName: iconName ?? name.trim(),
        imageId,
      },
      include: { image: true },
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Cuisine created successfully",
        data: {
          cuisine,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "Create Cuisine Route");
  }
}
