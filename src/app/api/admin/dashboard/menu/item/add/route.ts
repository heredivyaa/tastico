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
    const {
      name,
      description,
      price,
      weight,
      cuisineId,
      categoryId,
      image,
      isVeg, // ✅ ADD
    } = await req.json();


    // ---------------- VALIDATION ----------------
    if (!name || price === undefined || !cuisineId || !categoryId) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, price, cuisine and category are required",
          data: {},
        },
        { status: 400 }
      );
    }

    if (isNaN(Number(price))) {
      return NextResponse.json(
        {
          success: false,
          message: "Price must be a valid number",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId: string | null = null;

    if (image && image.startsWith("data:image")) {
      const uploaded = await uploadImage(image, null);

      const createdImg = await prisma.image.create({
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });

      imageId = createdImg.id;
    }

    // ---------------- CREATE MENU ITEM ----------------
    const menuItem = await prisma.menuItem.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
        price: Number(price),
        weight,
        categoryId,
        cuisineId,
        isVeg: isVeg ?? true,

        // author relation
        authorId: authUser.id,

        imageId,

        // price history
        priceHistory: [{
          price: Number(price),
        }],
      },
      include: {
        image: true,
      },
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Menu item created successfully",
        data: {
          menuItem,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "Add Menu Item Route");
  }
}
