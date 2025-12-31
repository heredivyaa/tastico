import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { BookingStatus } from "@/generated/prisma/enums";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(
  req: Request,
  context:any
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
        bookingOtp: true,
      },
    });

    if (!booking || !booking.bookingOtp) {
      return NextResponse.json(
        { error: "Booking or OTP not found" },
        { status: 404 }
      );
    }

    // ---------------- VALID STATE ----------------
    if (booking.status !== BookingStatus.IN_PROGRESS) {
      return NextResponse.json(
        { error: "Booking is not in progress" },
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
      record.completionUsed ||
      record.completionOTP !== otp ||
      new Date(record.expiresAt) < new Date()
    ) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.bookingOTP.update({
        where: { bookingId:id },
        data: {
          completionUsed: true,
        },
      }),

      prisma.booking.update({
        where: { id: id },
        data: {
          status: BookingStatus.COMPLETED,
        },
      }),

      prisma.bookingStatusHistory.create({
        data: {
          bookingId:id,
          status: BookingStatus.COMPLETED,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Service completed successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "Completion OTP Verification Route");
  }
}
