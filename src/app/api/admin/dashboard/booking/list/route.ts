import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getUserFromToken();
  if (!user || user.role !== "ADMIN")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const bookings = await prisma.booking.findMany({
    where: { status: "PENDING_ASSIGNMENT" },
    include: {
      customer: { include: { user: true } },
    },
  });

  return NextResponse.json({ bookings });
}
