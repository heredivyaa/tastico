import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // Only ADMIN can create menu items
    const authUser = await getUserFromToken();
    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Admin only" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { name, description, price, weight, cuisineId, categoryId, image } = body;

    // Validation
    if (!name || !price || !cuisineId || !categoryId) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    let imageId = null;

    // Upload image & create DB record
    if (image) {
      const uploaded = await uploadImage(image, null);

      const createdImg = await prisma.image.create({
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });

      imageId = createdImg.id;
    }

    // 🔥 Create Menu Item with correct relation: authorId
    const menuItem = await prisma.menuItem.create({
      data: {
        name,
        description,
        price,
        weight,
        categoryId,
        cuisineId,
        authorId: authUser.id,   // 👈 Correct field
        imageId,
        priceHistory: {
          create: { price },
        },
      },
      include: { image: true },
    });

    return NextResponse.json({ success: true, menuItem });
  } catch (err) {
    return handlePrismaError(err, "Add Menu Item");
  }
}
