// src/app/api/bookings/[bookingId]/ingredients/route.ts


// src/app/api/bookings/[bookingId]/ingredients/route.ts

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request, context: any) {
  try {
    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const { bookingId } = await context.params;
    const body = await req.json();

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return sendResponse({
        success: false,
        message: "Ingredient items are required",
        status: 400,
      });
    }

    /* ---------------- FETCH BOOKING ---------------- */
    const booking = await prisma.booking.findFirst({
      where: {
        id: bookingId,
        customer: { userId: user.id },
      },
      include: {
        bookingIngredients: true,
      },
    });

    if (!booking || !booking.billBreakdown) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    /* ---------------- BUSINESS RULES ---------------- */
    // Check if bookingIngredients is an array and not empty
    if (booking.bookingIngredients && booking.bookingIngredients.length > 0) {
      return sendResponse({
        success: false,
        message: "Ingredients already ordered for this booking",
        status: 409,
      });
    }

    if (["CANCELLED", "COMPLETED"].includes(booking.status)) {
      return sendResponse({
        success: false,
        message: "Cannot order ingredients for this booking",
        status: 400,
      });
    }

    /* ---------------- FETCH INGREDIENTS ---------------- */
    const ingredientIds = body.items.map((i: any) => i.ingredientId);

    const ingredients = await prisma.ingredient.findMany({
      where: {
        id: { in: ingredientIds },
        isActive: true,
      },
    });

    if (ingredients.length !== body.items.length) {
      return sendResponse({
        success: false,
        message: "Invalid ingredient(s)",
        status: 400,
      });
    }

    /* ---------------- CALCULATE INGREDIENT PRICE ---------------- */
    let ingredientTotal = 0;

    const bookingIngredientsData = body.items.map((item: any) => {
      const ingredient = ingredients.find(
        (i) => i.id === item.ingredientId
      )!;

      const price = Math.ceil(
        (item.quantity / ingredient.baseWeight) * ingredient.price
      );

      ingredientTotal += price;

      return {
        bookingId,
        ingredientId: ingredient.id,
        name: ingredient.name,
        unit: ingredient.baseUnit,
        quantity: item.quantity,
        price,
      };
    });

    /* ---------------- SAVE BOOKING INGREDIENTS ---------------- */
    await prisma.bookingIngredient.createMany({
      data: bookingIngredientsData,
    });

    /* ---------------- UPDATE BILL BREAKDOWN ---------------- */
    const newTotalAmount = booking.billBreakdown.totalAmount + ingredientTotal; // Assuming newTotalAmount is calculated here

    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        billBreakdown: {
          upsert: {
            update: {
              ingredientTotal,
              ingredientsOrdered: true,
              ingredientsPaid: false,
              totalAmount: newTotalAmount,
            },
            set: {
              ...booking.billBreakdown,
              ingredientTotal,
              ingredientsOrdered: true,
              ingredientsPaid: false,
              totalAmount: newTotalAmount,
            }
          }
        },
        totalAmount: newTotalAmount,
      },
    });

    /* ---------------- SUCCESS ---------------- */
    return sendResponse({
      success: true,
      message: "Ingredients ordered successfully",
      data: {
        ingredientTotal,
        newTotalAmount,
      },
      status: 201,
    });
  } catch (error) {
    return handlePrismaError(error, "Ingredient Booking API");
  }
}


export async function GET(
  _req: Request,
  context: any
) {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    const { bookingId } = await context.params;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        bookingPartners: true,
        customer: { include: { user: true } },
      },
    });
    if (!booking) {
      return sendResponse({
        success: false,
        message: "Booking not found",
        status: 404,
      });
    }

    /* ---------------- FETCH MENU ITEMS ---------------- */
    const itemIds = booking.bookingItems.map(bi => bi.menuItemId);
    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: itemIds } },
      include: {
        ingredients: {
          include: {
            ingredient: true,
          },
        },
      },
    });

    /* ---------------- AGGREGATE INGREDIENTS ---------------- */
    const ingredientMap = new Map<string, any>();

    for (const item of booking.bookingItems) {
      const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
      if (!menuItem) continue;

      for (const mi of menuItem.ingredients) {
        const key = mi.ingredientId;

        const qty =
          mi.quantity * booking.guestCount;

        if (!ingredientMap.has(key)) {
          ingredientMap.set(key, {
            ingredientId: mi.ingredient.id,
            name: mi.ingredient.name,
            unit: mi.unit,
            quantity: qty,
            pricePreview: Math.ceil(
              (qty / mi.ingredient.baseWeight) *
              mi.ingredient.price
            ),
          });
        } else {
          ingredientMap.get(key).quantity += qty;
        }
      }
    }

    return sendResponse({
      success: true,
      message: "Ingredients fetched",
      data: {
        items: Array.from(ingredientMap.values()),
      },
    });
  } catch (error) {
    return handlePrismaError(
      error,
      "Get Booking Ingredients"
    );
  }
}
