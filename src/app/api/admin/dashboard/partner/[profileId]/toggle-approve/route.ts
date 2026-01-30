// api/admin/dashboard/partner/[ProfileId]/toggle-approve/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { UserRole } from "@/generated/prisma/enums";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function PATCH(
  req: Request,
  context:any
) {
  try {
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

    // ================= FETCH PARTNER =================
    const partner = await prisma.partnerProfile.findUnique({
      where: { id: profileId },
      select: {
        id: true,
        userId: true,
        isPartnerApproved: true,
      },
    });

    if (!partner) {
      return NextResponse.json(
        { success: false, message: "Partner not found" },
        { status: 404 }
      );
    }

    const newApprovalStatus = !partner.isPartnerApproved;

    // ================= TRANSACTION =================
    const [updatedPartner, updatedUser] = await prisma.$transaction([
      prisma.partnerProfile.update({
        where: { id: profileId },
        data: { isPartnerApproved: newApprovalStatus },
        select: { id: true, isPartnerApproved: true },
      }),

      prisma.user.update({
        where: { id: partner.userId },
        data: {
          role: newApprovalStatus ? UserRole.PARTNER : UserRole.CUSTOMER,
        },
        select: { id: true, role: true },
      }),
//       const activeBookings = await prisma.bookingPartner.count({
//   where: {
//     partnerProfileId: profileId,
//     booking: { status: "ONGOING" },
//   },
// });

// if (!partner.isPartnerApproved && activeBookings > 0) {
//   return NextResponse.json(
//     { success: false, message: "Partner has active bookings" },
//     { status: 400 }
//   );
// }

    ]);

    // ================= RESPONSE =================
    return NextResponse.json({
      success: true,
      message: newApprovalStatus
        ? "Partner approved and role updated"
        : "Partner approval revoked and role downgraded",
      data: {
        partner: updatedPartner,
        user: updatedUser,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Toggle Partner Approval Route");
  }
}