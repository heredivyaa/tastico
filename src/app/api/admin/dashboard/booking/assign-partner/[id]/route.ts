import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { NextResponse } from "next/server";
import { BookingStatus } from "@/generated/prisma/enums";

export async function POST(
  _: Request,
  context:any
) {
  const user = await getUserFromToken();
  const {id}=await context.params;
  if (!user || user.role !== "ADMIN")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { partnerId } = await _.json();

  await prisma.bookingPartner.create({
    data: {
      bookingId: id,
      partnerId,
    },
  });

  await prisma.booking.update({
    where: { id: id },
    data: {
      status: BookingStatus.CONFIRMED,
      assignedById: user.id,
      statusHistory: {
        create: { status: BookingStatus.CONFIRMED },
      },
    },
  });

  return NextResponse.json({ success: true });
}
