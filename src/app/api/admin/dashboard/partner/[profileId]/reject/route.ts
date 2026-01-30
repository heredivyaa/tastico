// src/app/api/admin/dashboard/partner/[profileId]/reject/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { sendResponse } from "@/app/utils/sendResponse";
import { isAdmin } from "@/lib/isAdmin";

export async function POST(req: Request, context: any) {
  try {
    // ---------------- AUTH ----------------
    const admin:any = await getUserFromToken();
    // ---------------- AUTH CHECK ----------------
        const isadmin = await isAdmin();
        if (!isadmin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
        }

    const { profileId } =await context.params;
    const { reason } = await req.json();

    // ---------------- CHECK PROFILE ----------------
    const partnerProfile = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
      include: { user: true },
    });

    if (!partnerProfile) {
      return sendResponse({
        success: false,
        status: 404,
        message: "Partner profile not found",
      });
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction([
      prisma.partnerDocuments.deleteMany({
        where: { profileId },
      }),

      prisma.partnerProfile.update({
        where: { id: profileId },
        data: {
          isPartnerApproved: false,
        },
      }),

      prisma.auditLog.create({
        data: {
          userId: admin.id,
          action: "PARTNER_REJECTED",
          meta: { profileId, reason },
        },
      }),
    ]);

    // ---------------- NOTIFICATION ----------------
    await sendNotification({
      userId: partnerProfile.user.id,
      title: "Your Profile has Rejected",
      message: `Your partner profile was rejected. Reason: ${reason}`,
      email: partnerProfile.user.email,
    });

    return sendResponse({
      success: true,
      status: 200,
      message: "Partner rejected successfully. KYC reset.",
      data: {},
    });
  } catch (error) {
    return handlePrismaError(error, "Reject Partner Route");
  }
}
