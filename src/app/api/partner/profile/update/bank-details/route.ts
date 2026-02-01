// api/partner/profile/update/bank-details/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

/* ===================== GET ===================== */
export async function GET() {
  try {
    const user = await getUserFromToken();

    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: {
        documents: true,
      },
    });

    if (!partner) {
      return NextResponse.json(
        { success: false, message: "Partner profile not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        bankAccountNumber: partner.documents?.bankAccountNumber ?? "",
        ifscCode: partner.documents?.ifscCode ?? "",
        upiId: partner.documents?.upiId ?? "",
        panNumber: partner.documents?.panNumber ?? "",
      },
    });
  } catch (error) {
    return handlePrismaError(
      error,
      "GET /api/partner/profile/update/bank-details"
    );
  }
}

/* ===================== PATCH ===================== */
export async function PATCH(req: Request) {
  try {
    const user = await getUserFromToken();

    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { bankAccountNumber, ifscCode, upiId, panNumber } = body;

    const partner = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      select: { id: true },
    });

    if (!partner) {
      return NextResponse.json(
        { success: false, message: "Partner profile not found" },
        { status: 404 }
      );
    }

    await prisma.partnerDocuments.upsert({
      where: { profileId: partner.id },
      update: {
        bankAccountNumber,
        ifscCode,
        upiId,
        panNumber,
      },
      create: {
        profileId: partner.id,
        bankAccountNumber,
        ifscCode,
        upiId,
        panNumber,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Bank details updated successfully",
    });
  } catch (error) {
    return handlePrismaError(
      error,
      "PATCH /api/partner/profile/update/bank-details"
    );
  }
}
