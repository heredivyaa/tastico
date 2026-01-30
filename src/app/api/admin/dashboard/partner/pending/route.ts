// src/app/api/admin/dashboard/partner/pending/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET() {
  // ---------------- AUTH CHECK ----------------
  const isadmin = await isAdmin();
  if (!isadmin) {
    return sendResponse({
      success: false,
      message: "Access denied. Admins only.",
      status: 403,
    });
  }

  const partners = await prisma.partnerProfile.findMany({
    where: {
      isPartnerApproved: false,
      documents: { isNot: null },
      partnerRegistration: {
        payment: { status: "COMPLETED" },
      },
    },
    include: {
      user: true,
      documents: true,
      addresses: true,
      skills: true,
    },
  });

  return NextResponse.json({ partners });
}
