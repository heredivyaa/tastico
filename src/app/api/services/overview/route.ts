import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken(); // can be null

    // ---------------- PARTNERS (STAFF PREVIEW) ----------------
    const partners = await prisma.partnerProfile.findMany({
      where: {
        isPartnerApproved: true,
      },
      take: 8,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        yearsOfExperience: true,

        user: {
          select: {
            name: true,
            userImage: {
              select: { url: true },
            },
          },
        },

        // 🔥 CART
        cartItems: user
          ? {
              where: {
                userId: user.id,
                type: "PARTNER",
              },
              select: {
                quantity: true,
              },
            }
          : false,
      },
    });

    // ---------------- MENUS (GLOBAL PREVIEW) ----------------
    const menus = await prisma.menuItem.findMany({
      take: 8,
      orderBy: {
        id: "desc",
      },
      select: {
        id: true,
        name: true,
        price: true,

        image: { select: { url: true } },
        category: { select: { name: true } },
        cuisine: { select: { name: true } },

        // 🔥 CART
        cartItems: user
          ? {
              where: {
                userId: user.id,
                type: "MENU_ITEM",
              },
              select: {
                quantity: true,
              },
            }
          : false,
      },
    });

    // ---------------- EVENTS (EVENT TYPES PREVIEW) ----------------
    const events = await prisma.eventType.findMany({
      take: 8,
      orderBy: {
        id: "desc",
      },
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        iconName: true,

        image: {
          select: { url: true },
        },

        // 🔥 CART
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
    return NextResponse.json(
      {
        success: true,
        data: {
          partners: partners.map((p) => ({
            id: p.id,
            yearsOfExperience: p.yearsOfExperience,
            user: p.user,
            alreadyInCart: !!p.cartItems?.[0],
            cartQuantity: p.cartItems?.[0]?.quantity ?? 0,
          })),

          menus: menus.map((m) => ({
            id: m.id,
            name: m.name,
            price: m.price,
            image: m.image,
            category: m.category,
            cuisine: m.cuisine,
            alreadyInCart: !!m.cartItems?.[0],
            cartQuantity: m.cartItems?.[0]?.quantity ?? 0,
          })),

          events: events.map((e) => ({
            id: e.id,
            name: e.name,
            price: e.price,
            description: e.description,
            iconName: e.iconName,
            image: e.image,
            alreadyInCart: !!e.cartItems?.[0],
            cartQuantity: e.cartItems?.[0]?.quantity ?? 0,
          })),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Service overview error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load services overview",
      },
      { status: 500 }
    );
  }
}
