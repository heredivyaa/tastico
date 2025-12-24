

// src/app/api/bookings/user/my/list/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  try {
    const user = await getUserFromToken();
    if (!user)
      return NextResponse.json({ success: false }, { status: 401 });

    const bookings = await prisma.booking.findMany({
      where: {
        customer: {
          userId: user.id,
        },
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        status: true,
        bookingDate: true,
        startTime: true,
        endTime: true,
        totalAmount: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
