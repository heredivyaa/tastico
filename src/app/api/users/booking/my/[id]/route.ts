// src/app/api/bookings/user/my/[id]/route.ts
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

  const booking = await prisma.booking.findFirst({
    where: {
      id: id,
      customer: { userId: user.id },
    },
    include: {
      bookingItems: {
        include: {
          menuItem: true,
        },
      },
      payment: true,
      statusHistory: true,
    },
  });

  if (!booking)
    return NextResponse.json({ success: false }, { status: 404 });

  return NextResponse.json({
    success: true,
    data: booking,
  });
}
