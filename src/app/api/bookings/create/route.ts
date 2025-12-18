import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";


export async function POST(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const customer = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!customer)
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });

    const body = await req.json();

    const booking = await prisma.booking.create({
      data: {
        customerId: customer.id,
        serviceCategory: body.serviceCategory,
        bookingDate: new Date(body.bookingDate),
        startTime: new Date(body.startTime),
        endTime: new Date(body.endTime),
        guestCount: body.guestCount,

        addressLine1: body.addressLine1,
        addressLine2: body.addressLine2,
        latitude: body.latitude,
        longitude: body.longitude,

        cityId: body.cityId,
        eventTypeId: body.eventTypeId,

        totalAmount: body.totalAmount,
        bookingNotes: body.bookingNotes,
        specialInstructions: body.specialInstructions,

        status: BookingStatus.PAYMENT_PENDING,

        bookingItems: {
          create: body.menuItems?.map((item: any) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
          })),
        },

        statusHistory: {
          create: { status: BookingStatus.PAYMENT_PENDING },
        },
      },
    });

    return NextResponse.json({
      success: true,    
      bookingId: booking.id,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Booking creation failed" },
      { status: 500 }
    );
  }
}
