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
        {
          success: false,
          message: "Unauthorized access",
          error: { code: "UNAUTHORIZED" },
        },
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
        {
          success: false,
          message: "Customer profile not found",
          error: { code: "CUSTOMER_NOT_FOUND" },
        },
        { status: 404 }
      );
    }

    // ----------------------------
    // BODY
    // ----------------------------
    const body = await req.json();

    // ----------------------------
    // VALIDATE SERVICE CATEGORY
    // ----------------------------
    if (!Array.isArray(body.serviceCategory) || !body.serviceCategory.length) {
      return NextResponse.json(
        {
          success: false,
          message: "serviceCategory is required",
          error: { code: "INVALID_SERVICE_CATEGORY" },
        },
        { status: 400 }
      );
    }

    const serviceCategory = body.serviceCategory[0];

    // ----------------------------
    // DATE & TIME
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
        {
          success: false,
          message: "Invalid bookingDate, startTime or endTime",
          error: { code: "INVALID_DATE_TIME" },
        },
        { status: 400 }
      );
    }

    if (endTime <= startTime) {
      return NextResponse.json(
        {
          success: false,
          message: "endTime must be after startTime",
          error: { code: "INVALID_TIME_RANGE" },
        },
        { status: 400 }
      );
    }

    // ----------------------------
    // TOTAL AMOUNT
    // ----------------------------
    if (typeof body.totalAmount !== "number" || body.totalAmount <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid totalAmount is required",
          error: { code: "INVALID_AMOUNT" },
        },
        { status: 400 }
      );
    }

    // ----------------------------
    // CREATE BOOKING
    // ----------------------------
    const booking = await prisma.booking.create({
      data: {
        customerId: customer.id,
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

        bookingItems: {
          create: body.menuItems.map((item: any) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity ?? 1,
          })),
        },

        statusHistory: {
          create: {
            status: BookingStatus.PAYMENT_PENDING,
          },
        },
      },
    });

    // ----------------------------
    // SUCCESS RESPONSE
    // ----------------------------
    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        data: {
          bookingId: booking.id,
          status: booking.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "Booking create error:");
  }
}
