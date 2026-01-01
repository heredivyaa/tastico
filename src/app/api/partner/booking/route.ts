import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET() {
  const user = await getUserFromToken();
  if (!user || user.role !== "PARTNER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const partner = await prisma.partnerProfile.findUnique({
    where: { userId: user.id },
  });

  const bookings = await prisma.booking.findMany({
    where: {
      bookingPartners: {
        some: { partnerId: partner!.id },
      },
    },
    include: {
      customer: { include: { user: true } },
      city: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ data: bookings });
}
