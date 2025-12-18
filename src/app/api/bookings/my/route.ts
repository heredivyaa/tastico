import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  const user = await getUserFromToken();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const customer = await prisma.customerProfile.findUnique({
    where: { userId: user.id },
  });

  const bookings = await prisma.booking.findMany({
    where: { customerId: customer?.id },
    include: {
      bookingPartners: true,
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ bookings });
}
