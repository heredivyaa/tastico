// src/app/api/bookings/admin/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(
  _: Request,
    context:any
) {
  const {id}= await  context.params;
  const user = await getUserFromToken();
  if (!user || user.role !== "ADMIN")
    return NextResponse.json({ success: false }, { status: 403 });

  const booking = await prisma.booking.findUnique({
    where: { id: id },
    include: {
      customer: {
        include: { user: true },
      },
      bookingItems: {
        include: { menuItem: true },
      },
      payment: true,
      bookingPartners: {
        include: {
          partner: {
            include: { user: true },
          },
        },
      },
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
