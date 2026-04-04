import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { success } from "zod";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
  try {
    const user = await getUserFromToken();

    if (!user || user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const customerProfile = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!customerProfile) {
      return NextResponse.json(
        { error: "Customer profile not found" },
        { status: 404 }
      );
    }

    const [totalBookings, activeBookings, notifications] =
      await Promise.all([
        prisma.booking.count({
          where: { customerId: customerProfile.id },
        }),
        prisma.booking.count({
          where: {
            customerId: customerProfile.id,
            status: {
              in: [
                "CONFIRMED",
                "REACHED",
                "IN_PROGRESS",
              ],
            },
          },
        }),
        prisma.notification.count({
          where: {
            userId: user.id,
            seen: false,
          },
        }),
      ]);

    const partnerProfile = await prisma.partnerProfile.findFirst({
      where: { userId: user.id },
      include: {
        partnerRegistration: {
          include: { payment: true }
        }
      }
    });

    return NextResponse.json({
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        stats: {
          totalBookings,
          activeBookings,
          notifications,
        },
        partnerStatus: partnerProfile ? {
          isApproved: partnerProfile.isPartnerApproved,
          hasPaid: partnerProfile.partnerRegistration?.payment?.status === "COMPLETED",
          registrationId: partnerProfile.partnerRegistration?.id
        } : null,
      },
      success: true
    });
  } catch (error) {
    return handlePrismaError(error,"User dashboard error:")
  }
}
