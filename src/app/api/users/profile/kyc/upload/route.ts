import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { deleteImage, uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // ===============================
    // AUTH
    // ===============================
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const form = await req.formData();

    // ===============================
    // LOAD PROFILE + DOCUMENTS
    // ===============================
    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: {
        documents: {
          include: {
            aadhaarFront: true,
            aadhaarBack: true,
            certificationImage: true,
          },
        },
      },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "Partner profile not found" },
        { status: 404 }
      );
    }

    // ===============================
    // FILES
    // ===============================
    const aadhaarFront = form.get("aadhaarFront") as File | null;
    const aadhaarBack = form.get("aadhaarBack") as File | null;
    const certificate = form.get("certificate") as File | null;

    if (!aadhaarFront || !aadhaarBack) {
      return NextResponse.json(
        { error: "Aadhaar front & back required" },
        { status: 400 }
      );
    }

    // ===============================
    // DELETE OLD CLOUD IMAGES FIRST
    // ===============================
    if (profile.documents) {
      const oldImages = [
        profile.documents.aadhaarFront,
        profile.documents.aadhaarBack,
        profile.documents.certificationImage,
      ].filter(Boolean);

      for (const image of oldImages) {
        await deleteImage(image!.fileId);
      }

      // delete DB rows after cloud delete
      await prisma.image.deleteMany({
        where: {
          id: {
            in: oldImages.map((img) => img!.id),
          },
        },
      });
    }

    // ===============================
    // UPLOAD NEW IMAGES
    // ===============================
    const [frontUpload, backUpload, certUpload] = await Promise.all([
      uploadImage(aadhaarFront),
      uploadImage(aadhaarBack),
      certificate ? uploadImage(certificate) : null,
    ]);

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
