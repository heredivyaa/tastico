// app/api/users/cart/route.ts
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  try {
    const user = await getUserFromToken();

    // 🔐 Unauthorized
    if (!user?.id) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
        route: "GET /api/users/cart",
      });
    }

    const cart = await prisma.userCartItem.findMany({
      where: { userId: user.id },
      include: {
        partner: true,
        menuItem: true,
        eventType: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    return sendResponse({
      success: true,
      message: "Cart fetched successfully",
      data: cart,
      route: "GET /api/users/cart",
    });
  } catch (error) {
    return handlePrismaError(error, "GET /api/users/cart");
  }
}
