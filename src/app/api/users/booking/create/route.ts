import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus, ServiceCategory } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { notifyAdmins } from "@/app/utils/helpers/notifyAdmins";

export async function POST(req: Request) {
  try {
    /* ---------------- AUTH ---------------- */
    const user = await getUserFromToken();
    if (!user) {
      return sendResponse({
        success: false,
        message: "Unauthorized",
        status: 401,
      });
    }

    /* ---------------- CUSTOMER ---------------- */
    const customer = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!customer) {
      return sendResponse({
        success: false,
        message: "Customer not found",
        status: 404,
      });
    }

    const body = await req.json();

    /* ---------------- SERVICES ---------------- */
    const selectedServices: ServiceCategory[] = body.serviceCategory;
    if (!Array.isArray(selectedServices) || selectedServices.length === 0) {
      return sendResponse({
        success: false,
        message: "serviceCategory required",
        status: 400,
      });
    }

    /* ---------------- DATE & TIME ---------------- */
    const bookingDate = new Date(body.bookingDate);
    const startTime = new Date(`${body.bookingDate}T${body.startTime}`);
    const endTime = new Date(`${body.bookingDate}T${body.endTime}`);

    if (isNaN(startTime.getTime()) || isNaN(endTime.getTime()) || endTime <= startTime) {
      return sendResponse({
        success: false,
        message: "Invalid time range",
        status: 400,
      });
    }

    /* ---------------- BILL INPUTS ---------------- */
    const guestCount = body.guestCount;
    const bill = body.billBreakdown;
    const services = bill.services ?? {};

    const menuTotal = bill.menuTotal ?? 0;
    const guestRate = bill.guestCharges?.rate ?? 0;
    const guestAmount = guestRate * guestCount;

    /* ---------------- SERVICE CHARGES ---------------- */
    let cookCharge = 0;
    let chefCharge = 0;
    let waiterCharge = 0;
    let bartenderCharge = 0;
    let cleanerCharge = 0;

    // COOK & CHEF → dynamic pricing
    if (selectedServices.includes("COOK")) {
      cookCharge = menuTotal + guestAmount;
    }

    if (selectedServices.includes("CHEF")) {
      chefCharge = menuTotal + guestAmount; // ✅ FIXED
    }

    // Fixed price services
    if (selectedServices.includes("WAITER")) {
      waiterCharge = services.WAITER ?? 0;
    }

    if (selectedServices.includes("BARTENDER")) {
      bartenderCharge = services.BARTENDER ?? 0;
    }

    if (selectedServices.includes("CLEANER")) {
      cleanerCharge = services.CLEANER ?? 0;
    }

    const serviceTotal =
      cookCharge +
      chefCharge +
      waiterCharge +
      bartenderCharge +
      cleanerCharge;

    const ingredientTotal = bill.ingredientTotal ?? 0;
    const platformFee = bill.platformFee ?? 0;
    const eventCharges = bill.eventCharges ?? 0;

    const totalAmount =
      serviceTotal +
      ingredientTotal +
      platformFee +
      eventCharges;

    /* ---------------- AMOUNT VALIDATION ---------------- */
    if (totalAmount !== body.totalAmount) {
      return sendResponse({
        success: false,
        message: "Amount Calculation mismatch",
        data: {
          backend: totalAmount,
          frontend: body.totalAmount,
        },
        status: 400,
      });
    }

    /* ---------------- CREATE BOOKING ---------------- */
    const booking = await prisma.booking.create({
      data: {
        customerId: customer.id,
        serviceCategory: selectedServices[0], // primary service
        bookingDate,
        startTime,
        endTime,
        guestCount,

        addressLine1: body.addressLine1,
        addressLine2: body.addressLine2 ?? null,
        latitude: body.latitude ?? null,
        longitude: body.longitude ?? null,

        cityId: body.cityId ?? null,
        eventTypeId: body.eventTypeId ?? null,

        totalAmount,
        status: BookingStatus.PAYMENT_PENDING,

        bookingItems: body.menuItems?.length
          ? {
              create: body.menuItems.map((i: any) => ({
                menuItemId: i.menuItemId,
                quantity: i.quantity ?? 1,
              })),
            }
          : undefined,

        statusHistory: {
          create: { status: BookingStatus.PAYMENT_PENDING },
        },
      },
    });

    /* ---------------- BILL BREAKDOWN ---------------- */
    await prisma.bookingBillBreakdown.create({
      data: {
        bookingId: booking.id,

        cookCharge,
        chefCharge,
        waiterCharge,
        bartenderCharge,
        cleanerCharge,

        menuTotal,
        guestRate,
        guestCount,
        guestAmount,

        ingredientTotal,
        ingredientsPaid: false,
        ingredientsOrdered: false,

        platformFee,
        eventCharges,
        totalAmount,
      },
    });

    await notifyAdmins({
      title: "New Booking Created",
      message: `Booking ${booking.id} pending assignment`,
    });

    return sendResponse({
      success: true,
      message: "Booking created successfully",
      data: {
        bookingId: booking.id,
        totalAmount,
      },
      status: 201,
    });
  } catch (error) {
    return handlePrismaError(error, "Booking create error");
  }
}
