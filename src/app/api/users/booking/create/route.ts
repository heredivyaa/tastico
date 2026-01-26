import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { notifyAdmins } from "@/app/utils/helpers/notifyAdmins";

export async function POST(req: Request) {
  try {
    // ----------------------------
    // AUTH
    // ----------------------------
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized access",
        meta: { code: "UNAUTHORIZED" },
        status: 401,
      });
    }

    // ----------------------------
    // CUSTOMER
    // ----------------------------
    const customer = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!customer) {
      return sendResponse({
        success: false,
        message: "Customer profile not found",
        meta: { code: "CUSTOMER_NOT_FOUND" },
        status: 404,
      });
    }

    // ----------------------------
    // BODY
    // ----------------------------
    const body = await req.json();

    // ----------------------------
    // SERVICE CATEGORY
    // ----------------------------
    if (
      !Array.isArray(body.serviceCategory) ||
      body.serviceCategory.length === 0
    ) {
      return sendResponse({
        success: false,
        message: "serviceCategory is required",
        meta: { code: "INVALID_SERVICE_CATEGORY" },
        status: 400,
      });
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
      return sendResponse({
        success: false,
        message: "Invalid bookingDate, startTime or endTime",
        meta: { code: "INVALID_DATE_TIME" },
        status: 400,
      });
    }

    if (endTime <= startTime) {
      return sendResponse({
        success: false,
        message: "endTime must be after startTime",
        meta: { code: "INVALID_TIME_RANGE" },
        status: 400,
      });
    }

    // ----------------------------
    // 🔥 24 HOURS ADVANCE BOOKING VALIDATION
    // ----------------------------
    const ONE_DAY_IN_MS = 12 * 60 * 60 * 1000;   //12 hours
    const now = new Date();

    if (startTime.getTime() - now.getTime() < ONE_DAY_IN_MS) {
      return sendResponse({
        success: false,
        message:
          "Booking must be done at least 24 hours before service start time",
        meta: { code: "BOOKING_TOO_LATE" },
        status: 400,
      });
    }

    // ----------------------------
    // GUEST COUNT
    // ----------------------------
    if (typeof body.guestCount !== "number" || body.guestCount < 1) {
      return sendResponse({
        success: false,
        message: "Valid guestCount is required",
        meta: { code: "INVALID_GUEST_COUNT" },
        status: 400,
      });
    }

    // ----------------------------
    // TOTAL AMOUNT
    // ----------------------------
    if (typeof body.totalAmount !== "number" || body.totalAmount <= 0) {
      return sendResponse({
        success: false,
        message: "Valid totalAmount is required",
        meta: { code: "INVALID_AMOUNT" },
        status: 400,
      });
    }

    // ----------------------------
    // BILL BREAKDOWN
    // ----------------------------
    if (!body.billBreakdown || typeof body.billBreakdown !== "object") {
      return sendResponse({
        success: false,
        message: "billBreakdown is required",
        meta: { code: "INVALID_BILL_BREAKDOWN" },
        status: 400,
      });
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
        billBreakdown: body.billBreakdown,

        bookingNotes: body.bookingNotes ?? null,
        specialInstructions: body.specialInstructions ?? null,

        status: BookingStatus.PAYMENT_PENDING,

        bookingItems: body.menuItems?.length
          ? {
            create: body.menuItems.map((item: any) => ({
              menuItemId: item.menuItemId,
              quantity: item.quantity ?? 1,
            })),
          }
          : undefined,

        statusHistory: {
          create: {
            status: BookingStatus.PAYMENT_PENDING,
          },
        },
      },
    });

    // AFTER booking is created
    await notifyAdmins({
      title: "New Booking Created",
      message: `Booking ${booking.id} has been created and is pending assignment.`,
    });

    // ----------------------------
    // SUCCESS
    // ----------------------------
    return sendResponse({
      success: true,
      message: "Booking created successfully",
      data: {
        bookingId: booking.id,
        status: booking.status,
      },
      status: 201,
    });
    
  } catch (error) {
    return handlePrismaError(error, "Booking create error");
  }
}
