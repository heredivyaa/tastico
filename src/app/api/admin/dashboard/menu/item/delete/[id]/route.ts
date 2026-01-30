// api/admin/dashboard/menu/item/delete/[id]/route.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { deleteImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } 
) {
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

    // ---------------- PARAMS ----------------
    const { id } = await params;

    // ---------------- FETCH EXISTING ----------------
    const existing = await prisma.menuItem.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Menu item not found",
          data: {},
        },
        { status: 404 }
      );
    }


    // ---------------- DELETE PRICE HISTORY ----------------
    await prisma.menuItemPriceHistory.deleteMany({
      where: { menuItemId: id },
    });

    // ---------------- DELETE MENU ITEM ----------------
    await prisma.menuItem.delete({
      where: { id },
    });

    // ---------------- DELETE IMAGE (IMAGEKIT + DB) ----------------
    if (existing.image) {
      try {
        if (existing.image.fileId) {
          await deleteImage(existing.image.fileId); 
        }
      } catch (err) {
        console.warn("Image delete failed, continuing delete", err);
      }

      await prisma.image.delete({
        where: { id: existing.image.id },
      });
    }

    

    // ---------------- SUCCESS ----------------
    return sendResponse(
      {
        success: true,
        message: "Menu item deleted successfully",
        data: {},
        status: 200 ,
      }
    );

  } catch (error) {
    return handlePrismaError(error, "Delete Menu Item Route");
  }
}
