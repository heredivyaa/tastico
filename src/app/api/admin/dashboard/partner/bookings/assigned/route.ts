import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getUserFromToken();
  if (!user || user.role !== "PARTNER")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const partner = await prisma.partnerProfile.findUnique({
    where: { userId: user.id },
  });

  const bookings = await prisma.booking.findMany({
    where: {
      bookingPartners: {
        some: { partnerId: partner?.id },
      },
    },
    include: { customer: true },
  });

  return NextResponse.json({ bookings });
}
