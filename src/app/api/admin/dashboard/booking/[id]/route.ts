import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _req: Request,
  context: any
) {
  try {
    const { id } = await context.params;
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        city: true,
        eventType: true,
        payment: true,
        bookingOtp: true,

        bookingItems: {
          include: {
            menuItem: {
              include: {
                image: true,
              },
            },
          },
        },

        bookingPartners: {
          include: {
            partner: {
              include: {
                user: true,
              },
            },
          },
        },

        customer: {
          include: {
            user: true,
            address: true,
          },
        },

        statusHistory: {
          orderBy: {
            changedAt: "desc",
          },
        },
      },
    });


    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: booking });
  } catch (err) {
    return handlePrismaError(err);
  }
}
