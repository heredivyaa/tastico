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
        },
        { status: 403 }
      );
    }

    // ---------------- REQUEST BODY ----------------
    const { name, image } = await req.json();

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          message: "Category name is required",
        },
        { status: 400 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId: string | null = null;

    if (image) {
      const uploaded = await uploadImage(image, null);

      const imageRecord = await prisma.image.create({
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });

      imageId = imageRecord.id;
    }

    // ---------------- CREATE CATEGORY ----------------
    const category = await prisma.menuCategory.create({
      data: {
        name,
        imageId,
      },
      include: { image: true },
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        data: {
          category,
        },
        message: "Menu category created successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    return handlePrismaError(error,"Create menu category error:");
  }
}
