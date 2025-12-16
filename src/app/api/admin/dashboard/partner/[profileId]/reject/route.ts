// src/app/api/admin/dashboard/partner/[profileId]/reject/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function POST(
  req: Request,
  context: any
) {
  const admin = await getUserFromToken();
  const profileId=await context.params;
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { reason } = await req.json();

  await prisma.partnerDocuments.delete({
    where: { profileId: profileId },
  });

  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: "PARTNER_REJECTED",
      meta: { profileId: profileId, reason },
    },
  });

  return NextResponse.json({
    success: true,
    message: "Partner rejected. KYC reset.",
  });
}
