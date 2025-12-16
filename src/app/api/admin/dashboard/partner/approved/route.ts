// src/app/api/admin/dashboard/partner/approved/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  const user = await getUserFromToken();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const partners = await prisma.partnerProfile.findMany({
    where: { isPartnerApproved: true },
    include: {
      user: true,
      documents: true,
    },
  });

  return NextResponse.json({ partners });
}
