import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { BookingStatus } from "@/generated/prisma/enums";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(
  req: Request,
  context:any,
) {
  try {
    const {id}=await context.params;
   
    const { otp } = await req.json();

    // ---------------- AUTH (PARTNER) ----------------
    const user = await getUserFromToken();
    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- BOOKING ----------------
    const booking = await prisma.booking.findUnique({
      where: { id: id },
      include: {
        bookingPartners: true,
        customer: { include: { user: true } },
        bookingOtp: true,
      },
    });

    if (!booking || !booking.bookingOtp) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }
    if (!booking.bookingOtp) {
      return NextResponse.json(
        { error: "OTP not found" },
        { status: 404 }
      );
    }

    // ---------------- VALID STATE ----------------
    if (booking.status !== BookingStatus.CONFIRMED) {
      return NextResponse.json(
        { error: "Booking is not ready for arrival verification" },
        { status: 400 }
      );
    }

    // ---------------- PARTNER OWNERSHIP ----------------
    const isAssignedPartner = booking.bookingPartners.some(
      (bp) => bp.partnerId === user.id
    );

    if (!isAssignedPartner) {
      return NextResponse.json(
        { error: "You are not assigned to this booking" },
        { status: 403 }
      );
    }

    // ---------------- OTP VALIDATION ----------------
    const record = booking.bookingOtp;

    if (
      record.arrivalUsed ||
      record.arrivalOTP !== otp ||
      new Date(record.expiresAt) < new Date()
    ) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    // ---------------- GENERATE COMPLETION OTP ----------------
    const completionOtp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.bookingOTP.update({
        where: { id },
        data: {
          arrivalUsed: true,
          completionOTP: completionOtp,
          expiresAt: booking.endTime, // ✅ valid till service end
        },
      }),

      prisma.booking.update({
        where: { id: id },
        data: {
          status: BookingStatus.REACHED,
        },
      }),

      prisma.bookingStatusHistory.create({
        data: {
          bookingId:id,
          status: BookingStatus.REACHED,
        },
      }),
    ]);

    // ---------------- NOTIFY CUSTOMER ----------------
    await sendNotification({
      userId: booking.customer.user.id,
      title: "Partner Arrived",
      message: `Your completion OTP is ${completionOtp}`,
      email:booking.customer.user.email
    });

    return NextResponse.json({
      success: true,
      message: "Arrival OTP verified successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Arrival OTP Verification Route");
  }
}
