import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { BookingStatus } from "@/generated/prisma/enums";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // ===============================
    // AUTH
    // ===============================
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // ===============================
    // BODY
    // ===============================
    const {
      bookingId,
      rating,
      reviewText,
      partnerId,
      staffId,
      menuItemId,
    } = await req.json();

    if (!bookingId || !rating) {
      return NextResponse.json(
        { message: "Booking ID and rating are required" },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { message: "Rating must be between 1 and 5" },
        { status: 400 }
      );
    }

    // only one target allowed
    const targetCount = [partnerId, staffId, menuItemId].filter(Boolean).length;
    if (targetCount !== 1) {
      return NextResponse.json(
        { message: "Provide exactly one target (partner, staff, or menu item)" },
        { status: 400 }
      );
    }

    // ===============================
    // FETCH CUSTOMER PROFILE
    // ===============================
    const customerProfile = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!customerProfile) {
      return NextResponse.json(
        { message: "Customer profile not found" },
        { status: 404 }
      );
    }

    // ===============================
    // VALIDATE BOOKING
    // ===============================
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.customerId !== customerProfile.id) {
      return NextResponse.json(
        { message: "You are not allowed to rate this booking" },
        { status: 403 }
      );
    }

    if (booking.status !== BookingStatus.COMPLETED) {
      return NextResponse.json(
        { message: "Rating allowed only after booking completion" },
        { status: 400 }
      );
    }

    // ===============================
    // DUPLICATE CHECK
    // ===============================
    const existingRating = await prisma.rating.findFirst({
      where: {
        bookingId,
        customerId: customerProfile.id,
        OR: [
          partnerId ? { partnerId } : undefined,
          staffId ? { staffId } : undefined,
          menuItemId ? { menuItemId } : undefined,
        ].filter(Boolean) as any,
      },
    });

    if (existingRating) {
      return NextResponse.json(
        { message: "You have already rated this item" },
        { status: 400 }
      );
    }

    // ===============================
    // CREATE RATING + REVIEW
    // ===============================
    const result = await prisma.$transaction(async (tx) => {
      const createdRating = await tx.rating.create({
        data: {
          bookingId,
          customerId: customerProfile.id,
          partnerId,
          staffId,
          menuItemId,
          rating,
        },
      });

      if (reviewText && reviewText.trim().length > 0) {
        await tx.review.create({
          data: {
            ratingId: createdRating.id,
            reviewText,
          },
        });
      }

      return createdRating;
    });

    return sendResponse({
      success: true,
      message: "Rating submitted successfully",
      data: result,
    });
  } catch (error) {
    return handlePrismaError(error,"REVIEW_RATING_ERROR");
  }
}
