// app/api/users/cart/remove/route.ts
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function DELETE(req: Request) {
  try {
    const user = await getUserFromToken();

    if (!user?.id) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
        route: "DELETE /api/users/cart/remove",
      });
    }

    const { menuItemId } = await req.json();

    if (!menuItemId) {
      return sendResponse({
        success: false,
        message: "Menu item ID is required",
        status: 400,
        route: "DELETE /api/users/cart/remove",
      });
    }

    const cartItem = await prisma.userCartItem.findFirst({
      where: {
        userId: user.id,
        menuItemId,
      },
    });

    if (!cartItem) {
      return sendResponse({
        success: false,
        message: "Cart item not found",
        status: 404,
        route: "DELETE /api/users/cart/remove",
      });
    }

    await prisma.userCartItem.delete({
      where: { id: cartItem.id },
    });

    return sendResponse({
      success: true,
      message: "Item removed from cart",
      route: "DELETE /api/users/cart/remove",
    });
  } catch (error) {
    return handlePrismaError(error, "DELETE /api/users/cart/remove");
  }
}
