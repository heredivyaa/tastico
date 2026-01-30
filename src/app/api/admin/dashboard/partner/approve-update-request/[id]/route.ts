import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { RequestStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function POST(
  _req: Request,
  context:any
) {
  try {
    const {id}=await context.params;
    // ---------------- AUTH CHECK ----------------
    const admin:any=await getUserFromToken();
        const isadmin = await isAdmin();
        if (!isadmin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
        }

    const request = await prisma.profileUpdateRequest.findUnique({
      where: { id: id },
    });

    if (!request || request.status !== RequestStatus.PENDING) {
      return NextResponse.json(
        { error: "Invalid update request" },
        { status: 400 }
      );
    }

    await prisma.profileUpdateRequest.update({
      where: { id: request.id },
      data: {
        status: RequestStatus.APPROVED,
        adminId: admin.id,
        reviewedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profile update request approved",
    });
  } catch (err) {
    return handlePrismaError(err);
  }
}
