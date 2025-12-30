import { BookingStatus } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  await prisma.booking.update({
    where: { id: params.id },
    data: { status: BookingStatus.COMPLETED },
  });

  return NextResponse.json({ success: true });
}
