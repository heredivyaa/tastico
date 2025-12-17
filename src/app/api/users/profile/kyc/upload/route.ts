import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // ===============================
    // AUTH
    // ===============================
    const user = await getUserFromToken();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const form = await req.formData();

    // ===============================
    // LOAD PROFILE + DOCUMENTS
    // ===============================
    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: { documents: true },
    });

    if (!profile)
      return NextResponse.json(
        { error: "Partner profile not found" },
        { status: 404 }
      );

    // ===============================
    // FILES
    // ===============================
    const aadhaarFront = form.get("aadhaarFront") as File | null;
    const aadhaarBack = form.get("aadhaarBack") as File | null;
    const certificate = form.get("certificate") as File | null;

    if (!aadhaarFront || !aadhaarBack)
      return NextResponse.json(
        { error: "Aadhaar front & back required" },
        { status: 400 }
      );

    // ===============================
    // DELETE OLD IMAGES (DB ONLY)
    // ===============================
    if (profile.documents) {
      await prisma.image.deleteMany({
        where: {
          id: {
            in: [
              profile.documents.aadhaarFrontId,
              profile.documents.aadhaarBackId,
              profile.documents.certificationImageId,
            ].filter(Boolean) as string[],
          },
        },
      });
    }

    // ===============================
    // UPLOAD NEW IMAGES
    // ===============================
    const frontUpload = await uploadImage(aadhaarFront);
    const backUpload = await uploadImage(aadhaarBack);
    const certUpload = certificate
      ? await uploadImage(certificate)
      : null;

    // ===============================
    // CREATE IMAGE ROWS
    // ===============================
    const [frontImage, backImage, certImage] = await Promise.all([
      prisma.image.create({ data: frontUpload }),
      prisma.image.create({ data: backUpload }),
      certUpload ? prisma.image.create({ data: certUpload }) : null,
    ]);

    // ===============================
    // UPSERT DOCUMENTS
    // ===============================
    await prisma.partnerDocuments.upsert({
      where: { profileId: profile.id },
      create: {
        profileId: profile.id,
        aadhaarFrontId: frontImage.id,
        aadhaarBackId: backImage.id,
        certificationImageId: certImage?.id ?? null,

        aadhaarNumber: form.get("aadhaarNumber") as string,
        panNumber: form.get("panNumber") as string,
        bankAccountNumber: form.get("bankAccountNumber") as string,
        ifscCode: form.get("ifscCode") as string,
        upiId: form.get("upiId") as string,
      },
      update: {
        aadhaarFrontId: frontImage.id,
        aadhaarBackId: backImage.id,
        certificationImageId: certImage?.id ?? null,

        aadhaarNumber: form.get("aadhaarNumber") as string,
        panNumber: form.get("panNumber") as string,
        bankAccountNumber: form.get("bankAccountNumber") as string,
        ifscCode: form.get("ifscCode") as string,
        upiId: form.get("upiId") as string,
      },
    });

    return NextResponse.json({
      success: true,
      message: "KYC uploaded successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "KYC Upload Route");
  }
}
