import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // ----------------------------
    // AUTH
    // ----------------------------
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ----------------------------
    // CUSTOMER
    // ----------------------------
    const customer = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    // ----------------------------
    // BODY
    // ----------------------------
    const body = await req.json();

    // ----------------------------
    // VALIDATE SERVICE CATEGORY
    // Prisma expects SINGLE enum, frontend sends array
    // ----------------------------
    if (
      !Array.isArray(body.serviceCategory) ||
      body.serviceCategory.length === 0
    ) {
      return NextResponse.json(
        { error: "serviceCategory is required" },
        { status: 400 }
      );
    }

    const serviceCategory = body.serviceCategory[0]; // ✅ FIX

    // ----------------------------
    // DATE & TIME HANDLING
    // ----------------------------
    const bookingDate = new Date(body.bookingDate);
    const startTime = new Date(`${body.bookingDate}T${body.startTime}`);
    const endTime = new Date(`${body.bookingDate}T${body.endTime}`);

    if (
      isNaN(bookingDate.getTime()) ||
      isNaN(startTime.getTime()) ||
      isNaN(endTime.getTime())
    ) {
      return NextResponse.json(
        { error: "Invalid bookingDate, startTime or endTime" },
        { status: 400 }
      );
    }

    if (endTime <= startTime) {
      return NextResponse.json(
        { error: "endTime must be after startTime" },
        { status: 400 }
      );
    }

    // ----------------------------
    // VALIDATE TOTAL AMOUNT
    // ----------------------------
    if (
      typeof body.totalAmount !== "number" ||
      body.totalAmount <= 0
    ) {
      return NextResponse.json(
        { error: "Valid totalAmount is required" },
        { status: 400 }
      );
    }

    // ----------------------------
    // CREATE BOOKING
    // ----------------------------
    const booking = await prisma.booking.create({
      data: {
        customerId: customer.id,

        // ✅ SINGLE ENUM VALUE
        serviceCategory,

        bookingDate,
        startTime,
        endTime,
        guestCount: body.guestCount,

        addressLine1: body.addressLine1,
        addressLine2: body.addressLine2 ?? null,
        latitude: body.latitude ?? null,
        longitude: body.longitude ?? null,

        cityId: body.cityId ?? null,
        eventTypeId: body.eventTypeId ?? null,

        totalAmount: body.totalAmount,
        bookingNotes: body.bookingNotes ?? null,
        specialInstructions: body.specialInstructions ?? null,

        status: BookingStatus.PAYMENT_PENDING,

        // ----------------------------
        // BOOKING ITEMS
        // ----------------------------
        bookingItems: {
          create: body.menuItems.map((item: any) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity ?? 1,
          })),
        },

        // ----------------------------
        // STATUS HISTORY
        // ----------------------------
        statusHistory: {
          create: {
            status: BookingStatus.PAYMENT_PENDING,
          },
        },
      },
    });

    // ----------------------------
    // RESPONSE
    // ----------------------------
    return NextResponse.json({
      success: true,
      bookingId: booking.id,
    });
  } catch (error) {
    return handlePrismaError(error,"Booking create error:")
  }
}
