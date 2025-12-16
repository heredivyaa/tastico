import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";


type RouteContext = {
  params: Promise<{
    profileId: string;
  }>;
};

export async function PUT(
  _req: Request,
  { params }: RouteContext
) {
  try {
    const { profileId } =await  params;

    if (!profileId) {
      return NextResponse.json(
        { error: "Profile ID missing" },
        { status: 400 }
      );
    }

    const admin = await getUserFromToken();
    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ===============================
    // FETCH PARTNER + USER
    // ===============================
    const partner = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
      include: { user: true },
    });

    if (!partner) {
      return NextResponse.json(
        { error: "Partner profile not found" },
        { status: 404 }
      );
    }

    // ===============================
    // TRANSACTION (VERY IMPORTANT)
    // ===============================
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

      // 3️⃣ Upgrade User Role → PARTNER
      await tx.user.update({
        where: { id: partner.userId },
        data: { role: "PARTNER" },
      });

      // 4️⃣ Create Staff entry (only if not exists)
      const existingStaff = await tx.staff.findFirst({
        where: { profileId },
      });

      if (!existingStaff) {
        await tx.staff.create({
          data: {
            profileId,
          },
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

      // 6️⃣ Optional Notification
      await tx.notification.create({
        data: {
          userId: partner.userId,
          title: "Partner Approved 🎉",
          message: "Your partner profile has been approved. You are now live!",
        },
      });
    });

    return NextResponse.json({
      success: true,
      message: "Partner approved and staff created successfully",
    });
    
  } catch (error) {
    return handlePrismaError(error, "Approve Partner Route");
  }
}
