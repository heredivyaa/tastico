// src/app/api/bookings/partner/my/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(
  _: Request,
    context:any
) {
  const {id}= await  context.params;
  const user = await getUserFromToken();
  if (!user)
    return NextResponse.json({ success: false }, { status: 401 });

  const partner = await prisma.partnerProfile.findUnique({
    where: { userId: user.id },
  });

  if (!partner)
    return NextResponse.json({ success: false }, { status: 403 });

  const booking = await prisma.booking.findFirst({
    where: {
      id: id,
      bookingPartners: {
        some: { partnerId: partner.id },
      },
    },
    include: {
      customer: {
        include: { user: true },
      },
      bookingItems: {
        include: { menuItem: true },
      },
      payment: true,
    },
  });

  if (!booking)
    return NextResponse.json({ success: false }, { status: 404 });

  return NextResponse.json({
    success: true,
    data: booking,
  });
}
