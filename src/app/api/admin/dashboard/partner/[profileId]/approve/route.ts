import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendNotification } from "@/app/utils/helpers/notificationHelper";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ profileId: string }> } // ✅ Next 15+
) {
  try {
    // ---------------- PARAMS ----------------
    const { profileId } = await params;

    if (!profileId) {
      return NextResponse.json(
        {
          success: false,
          message: "Profile ID is required",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- AUTH CHECK ----------------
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

    // ---------------- FETCH PARTNER ----------------
    const partner = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
      include: { user: true },  
    });

    if (!partner) {
      return NextResponse.json(
        {
          success: false,
          message: "Partner profile not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- TRANSACTION ----------------
    await prisma.$transaction(async (tx) => {
      // 1️⃣ Approve Partner Profile
      await tx.partnerProfile.update({
        where: { id: profileId },
        data: { isPartnerApproved: true },
      });

      // 2️⃣ Approve Partner Registration
      await tx.partnerRegistration.update({
        where: { profileId },
        data: { isPartnerApproved: true },
      });

      // 3️⃣ Upgrade User Role
      await tx.user.update({
        where: { id: partner.userId },
        data: { role: "PARTNER" },
      });

      // 4️⃣ Create Staff (idempotent)
      const existingStaff = await tx.staff.findFirst({
        where: { profileId },
      });

      if (!existingStaff) {
        await tx.staff.create({
          data: { profileId },
        });
      }

      // 5️⃣ Audit Log
      await tx.auditLog.create({
        data: {
          userId: admin.id,
          action: "PARTNER_APPROVED",
          meta: {
            profileId,
            approvedBy: admin.id,
          },
        },
      });

      
    });
    
    // 6️⃣ Notification
    await sendNotification({
      userId: partner.userId,
      title: "Partner Approved 🎉",
      message:
        "Your partner profile has been approved. You are now live!",
      email: partner.user.email,
    });
    
    // ---------------- SUCCESS ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Partner approved and staff created successfully",
        data: {},
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Approve Partner Route");
  }
}
