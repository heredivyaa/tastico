import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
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
        image: {
          select: { url: true },
        },
        iconName: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          partners,
          menus,
          events,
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
