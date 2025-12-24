import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        city: true,
        customer: {
          include: {
            user: {
              select: { name: true, phone: true },
            },
          },
        },
        bookingPartners: {
          include: {
            partner: {
              include: {
                user: { select: { name: true } },
              },
            },
          },
        },
      },
    });

    return NextResponse.json({ success: true, data: bookings });
  } catch (err) {
    return handlePrismaError(err);
  }
}
