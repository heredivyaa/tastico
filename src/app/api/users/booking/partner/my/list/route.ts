// src/app/api/bookings/partner/my/list/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  const user = await getUserFromToken();
  if (!user)
    return NextResponse.json({ success: false }, { status: 401 });

  const partner = await prisma.partnerProfile.findUnique({
    where: { userId: user.id },
  });

  if (!partner)
    return NextResponse.json({ success: false }, { status: 403 });

  const bookings = await prisma.booking.findMany({
    where: {
      bookingPartners: {
        some: {
          partnerId: partner.id,
        },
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
}
