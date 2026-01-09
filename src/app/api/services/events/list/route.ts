import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken(); // can be null

    const events = await prisma.eventType.findMany({
      orderBy: {
        name: "asc",
      },

      select: {
        id: true,
        name: true,
        price: true,
        description: true,

        image: {
          select: { url: true },
        },

        // ---------------- CART (🔥 SIMPLE & FAST) ----------------
        cartItems: user
          ? {
              where: {
                userId: user.id,
                type: "EVENT_TYPE",
              },
              select: {
                quantity: true,
              },
            }
          : false,
      },
    });

    // ---------------- FORMAT RESPONSE ----------------
    const formattedEvents = events.map((event) => {
      const cartItem = event.cartItems?.[0];

      return {
        id: event.id,
        name: event.name,
        price: event.price,
        description: event.description,
        image: event.image,

        // 🔥 CART FLAGS
        alreadyInCart: !!cartItem,
        cartQuantity: cartItem?.quantity ?? 0,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        events: formattedEvents,
      },
    });
  } catch (error) {
    console.error("Event list error:", error);
    return NextResponse.json(
      { error: "Failed to load events" },
      { status: 500 }
    );
  } 
}
