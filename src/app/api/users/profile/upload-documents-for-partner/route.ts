import { NextResponse } from "next/server";
import { uploadImage } from "@/app/utils/uploader";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    // -----------------------------
    // AUTH CHECK
    // -----------------------------
    const user = await getUserFromToken();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const form = await req.formData();

    const front = form.get("aadhaarFront") as File | null;
    const back = form.get("aadhaarBack") as File | null;
    const certificate = form.get("certificate") as File | null;

    // -----------------------------
    // GET PROFILE + DOCUMENTS
    // -----------------------------
    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
      include: { documents: true },
    });

    if (!profile)
      return NextResponse.json(
        { error: "Partner profile not found" },
        { status: 404 }
      );

    const uploads: any = {};

    // -----------------------------
    // HELPER: upload + upsert image
    // -----------------------------
    async function uploadAndSaveImage(
      file: File,
      existingImageId?: string | null
    ) {
      const { url, fileId } = await uploadImage(file, null);

      if (existingImageId) {
        // update existing image
        const img = await prisma.image.update({
          where: { id: existingImageId },
          data: { url, fileId },
        });
        return img.id;
      } else {
        // create new image
        const img = await prisma.image.create({
          data: { url, fileId },
        });
        return img.id;
      }
    }

    // -----------------------------
    // UPLOAD FRONT
    // -----------------------------
    if (front) {
      uploads.aadhaarFrontId = await uploadAndSaveImage(
        front,
        profile.documents?.aadhaarFrontId
      );
    }

    // -----------------------------
    // UPLOAD BACK
    // -----------------------------
    if (back) {
      uploads.aadhaarBackId = await uploadAndSaveImage(
        back,
        profile.documents?.aadhaarBackId
      );
    }

    // -----------------------------
    // UPLOAD CERTIFICATE
    // -----------------------------
    if (certificate) {
      uploads.certificationImageId = await uploadAndSaveImage(
        certificate,
        profile.documents?.certificationImageId
      );
    }

    // -----------------------------
    // UPSERT PARTNER DOCUMENTS
    // -----------------------------
    await prisma.partnerDocuments.upsert({
      where: { profileId: profile.id },
      create: {
        profileId: profile.id,
        ...uploads,
      },
      update: uploads,
    });

    return NextResponse.json({
      success: true,
      message: "Documents uploaded successfully",
    });
  } catch (err) {
    return handlePrismaError(err, "UPLOAD_DOCS_ERROR Route");
  }
}
