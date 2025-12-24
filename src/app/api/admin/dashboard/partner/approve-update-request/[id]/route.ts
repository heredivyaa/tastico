import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { RequestStatus } from "@/generated/prisma/enums";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(
  _req: Request,
  context:any
) {
  try {
    const {id}=await context.params;
    const admin = await getUserFromToken();
    if (!admin || admin.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
