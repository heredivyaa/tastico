// src/app/api/bookings/admin/list/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  const user = await getUserFromToken();
  if (!user || user.role !== "ADMIN")
    return NextResponse.json({ success: false }, { status: 403 });

  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      customer: {
        include: { user: true },
      },
      payment: true,
    },
  });

  return NextResponse.json({
    success: true,
    data: bookings,
  });
}
