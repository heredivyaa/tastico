import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus, ServiceCategory } from "@prisma/client";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { notifyAdmins } from "@/app/utils/helpers/notifyAdmins";
import { isAdmin } from "@/lib/isAdmin";
import { transporter } from "@/app/utils/mailer";
import { getBookingConfirmationEmail } from "@/app/utils/emailTemplates";

/* ======================================================
   TIME UTILS
====================================================== */
function to24Hour(time: string) {
  if (!time || typeof time !== "string") return null;

  const match = time.trim().toUpperCase().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (!match) return null;

  let [, hours, minutes, period] = match;
  let h = Number(hours);

  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;

  return `${h.toString().padStart(2, "0")}:${minutes}`;
}

/* ======================================================
   CUSTOMER PROFILE RESOLVER
====================================================== */
async function resolveCustomerProfile(
  currentUserId: string,
) {
  const userId = currentUserId;

  if (!userId) {
    throw new Error("customerUserId is required for admin booking");
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("Invalid customer user");

  let profile = await prisma.customerProfile.findUnique({
    where: { userId },
  });

  if (!profile) {
    profile = await prisma.customerProfile.create({
      data: { userId },
    });
  }

  return profile.id;
}

/* ======================================================
   BILL CALCULATION
====================================================== */
function calculateBill({
  selectedServices,
  bill,
  guestCount,
  expectedTotal,
}: {
  selectedServices: ServiceCategory[];
  bill: any;
  guestCount: number;
  expectedTotal: number;
}) {
  const services = bill.services ?? {};

  const menuTotal = bill.menuTotal ?? 0;
  const ingredientTotal = bill.ingredientTotal ?? 0;
  const platformFee = bill.platformFee ?? 0;
  const eventCharges = bill.eventCharges ?? 0;

  const guestRate = bill.guestCharges?.rate ?? 0;

  const isSinger = selectedServices.includes("SINGER");

  /* ---------------- GUEST AMOUNT ---------------- */
  const guestAmount = isSinger ? 0 : guestRate * guestCount;

  /* ---------------- SERVICE CHARGES ---------------- */
  let cookCharge = 0;
  let chefCharge = 0;
  let waiterCharge = 0;
  let bartenderCharge = 0;
  let cleanerCharge = 0;
  let singerCharge = 0;

  // Chef & Cook → menu + guest
  if (selectedServices.includes("COOK")) {
    cookCharge = menuTotal + guestAmount;
  }

  if (selectedServices.includes("CHEF")) {
    chefCharge = menuTotal + guestAmount;
  }

  // Flat services
  if (selectedServices.includes("WAITER")) {
    waiterCharge = services.WAITER ?? 0;
  }

  if (selectedServices.includes("BARTENDER")) {
    bartenderCharge = services.BARTENDER ?? 0;
  }

  if (selectedServices.includes("CLEANER")) {
    cleanerCharge = services.CLEANER ?? 0;
  }

  if (selectedServices.includes("SINGER")) {
    singerCharge = services.SINGER ?? 0;
  }

  /* ---------------- TOTAL ---------------- */
  const totalAmount =
    cookCharge +
    chefCharge +
    waiterCharge +
    bartenderCharge +
    cleanerCharge +
    singerCharge +
    ingredientTotal +
    platformFee +
    eventCharges;

  /* ---------------- VALIDATION ---------------- */
  if (totalAmount !== expectedTotal) {
    throw new Error("Amount calculation mismatch");
  }

  return {
    cookCharge,
    chefCharge,
    waiterCharge,
    bartenderCharge,
    cleanerCharge,
    singerCharge,
    menuTotal,
    guestRate: isSinger ? 0 : guestRate,
    guestCount: isSinger ? 0 : guestCount,
    guestAmount,
    ingredientTotal,
    ingredientsPaid: false,
    ingredientsOrdered: false,
    platformFee,
    eventCharges,
    additionalChargeAmount: 0,
    totalAmount,
  };
}


/* ======================================================
   POST HANDLER
====================================================== */
import dayjs from "dayjs";

/* ======================================================
   POST HANDLER
====================================================== */
export async function POST(req: Request) {
  try {
    /* ---------------- AUTH ---------------- */
    const currentUser = await getUserFromToken();
    if (!currentUser) return sendResponse({ success: false, message: "Unauthorized", status: 401 });

    const admin = await isAdmin();
    const body = await req.json();

    /* ---------------- CUSTOMER PROFILE ---------------- */
    let customerProfileId: string;
    try {
      customerProfileId = await resolveCustomerProfile(
        currentUser.id,
      );
    } catch (err: any) {
      return sendResponse({ success: false, message: err.message, status: 400 });
    }

    /* ---------------- SERVICES ---------------- */
    const selectedServices: ServiceCategory[] = body.serviceCategory;
    if (!Array.isArray(selectedServices) || !selectedServices.length) {
      return sendResponse({
        success: false,
        message: "serviceCategory required",
        status: 400,
      });
    }

    /* ---------------- DATE & TIME ---------------- */
    const bookingDate = new Date(body.bookingDate);
    if (isNaN(bookingDate.getTime())) {
      return sendResponse({
        success: false,
        message: "Invalid booking date",
        status: 400,
      });
    }

    const start24 = to24Hour(body.startTime);
    const end24 = to24Hour(body.endTime);

    if (!start24 || !end24) {
      return sendResponse({
        success: false,
        message: "Invalid time format",
        status: 400,
      });
    }

    const startTime = new Date(`${body.bookingDate}T${start24}:00`);
    const endTime = new Date(`${body.bookingDate}T${end24}:00`);

    if (endTime <= startTime) {
      endTime.setDate(endTime.getDate() + 1);
    }

    if (endTime <= startTime) {
      return sendResponse({
        success: false,
        message: "Invalid time range ,please check it",
        status: 400,
      });
    }
    /* ---------------- LEAD TIME CHECK (6 HOURS) ---------------- */
    const MIN_LEAD_TIME_HOURS = 6;
    const minLeadTime = dayjs().add(MIN_LEAD_TIME_HOURS, "hour");

    if (dayjs(startTime).isBefore(minLeadTime)) {
      return sendResponse({
        success: false,
        message: `Minimum ${MIN_LEAD_TIME_HOURS} hours lead time required. Your booking must start after ${minLeadTime.format("hh:mm A")}.`,
        status: 400,
      });
    }


    /* ---------------- BILL ---------------- */
    let billData;
    try {
      billData = calculateBill({
        selectedServices,
        bill: body.billBreakdown,
        guestCount: body.guestCount,
        expectedTotal: body.totalAmount, // This is explicitly checked in calculateBill
      });
    } catch (err: any) {
      return sendResponse({ success: false, message: err.message, status: 400 });
    }

    /* ---------------- COUPON VALIDATION ---------------- */
    let finalAmount = billData.totalAmount;
    let discountAmount = 0;
    const couponId = body.couponId;

    if (couponId) {
      const coupon = await prisma.coupon.findUnique({
        where: { id: couponId },
      });

      if (!coupon) {
        return sendResponse({ success: false, message: "Invalid coupon", status: 400 });
      }

      if (!coupon.active) {
        return sendResponse({ success: false, message: "Coupon inactive", status: 400 });
      }

      if (dayjs().isAfter(dayjs(coupon.expiryDate))) {
        return sendResponse({ success: false, message: "Coupon expired", status: 400 });
      }

      if (coupon.minAmount && billData.totalAmount < coupon.minAmount) {
        return sendResponse({ success: false, message: "Minimum amount not met for coupon", status: 400 });
      }

      // Check usage limit
      if (coupon.maxUsagePerUser) {
        const usageCount = await prisma.couponUsage.count({
          where: { couponId, userId: currentUser.id },
        });
        if (usageCount >= coupon.maxUsagePerUser) {
          return sendResponse({ success: false, message: "Coupon usage limit exceeded", status: 400 });
        }
      }

      // Calculate Discount
      if (coupon.discountType === "PERCENTAGE") {
        discountAmount = (billData.totalAmount * coupon.discountValue) / 100;
        if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
          discountAmount = coupon.maxDiscount;
        }
      } else if (coupon.discountType === "FLAT") {
        discountAmount = coupon.discountValue;
      }

      if (discountAmount > billData.totalAmount) {
        discountAmount = billData.totalAmount;
      }

      finalAmount = billData.totalAmount - discountAmount;
    }


    /* ---------------- TRANSACTION ---------------- */
    const booking = await prisma.$transaction(async (tx) => {
      const booking = await tx.booking.create({
        data: {
          customerId: customerProfileId,
          serviceCategory: selectedServices[0],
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

          totalAmount: finalAmount, // Store Final Discounted Amount
          couponId: couponId ?? null, // Store Coupon ID

          status: selectedServices.includes("SINGER") ? BookingStatus.PENDING_ASSIGNMENT : BookingStatus.PAYMENT_PENDING,
          statusHistory: [
            { status: selectedServices.includes("SINGER") ? BookingStatus.PENDING_ASSIGNMENT : BookingStatus.PAYMENT_PENDING },
          ],

          // Correct nested composite initialization:
          billBreakdown: {
            set: {
              ...billData,
              totalAmount: finalAmount
            }
          },
          bookingItems: {
            set: (body.menuItems && Array.isArray(body.menuItems))
              ? body.menuItems.map((item: any) => ({
                menuItemId: item.menuItemId,
                quantity: item.quantity || 1,
              }))
              : []
          }
        },
      });

      // If coupon used, record usage
      if (couponId) {
        await tx.couponUsage.create({
          data: {
            couponId,
            userId: currentUser.id,
            bookingId: booking.id,
          },
        });
      }

      return booking;
    });

    /* ---------------- NOTIFY ---------------- */
    await notifyAdmins({
      title: "New Booking Created",
      message: `Booking ${booking.id} pending assignment`,
    });

    // Send Confirmation Email to User
    try {
      if (currentUser.email) {
        const emailHtml = getBookingConfirmationEmail(booking, currentUser);
        await transporter.sendMail({
          from: `"Tastico" <${process.env.EMAIL_USER}>`,
          to: currentUser.email,
          subject: `Booking Confirmed! - #${booking.id.toString().slice(-6).toUpperCase()}`,
          html: emailHtml,
        });
        console.log(`Confirmation email sent to ${currentUser.email}`);
      }
    } catch (emailError) {
      console.error("Failed to send confirmation email:", emailError);
      // We don't want to fail the whole request if email fails, 
      // but it's good to log it.
    }

    return sendResponse({
      success: true,
      message: "Booking created successfully",
      status: 201,
      data: {
        bookingId: booking.id,
        totalAmount: finalAmount,
        discountAmount,
        requiresApproval: selectedServices.includes("SINGER")
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Booking create error");
  }
}
