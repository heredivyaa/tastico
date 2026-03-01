import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { uploadImage } from "@/app/utils/uploader";

export async function PUT(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken();

    if (!user || user.role !== "PARTNER") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // ---------------- FORM DATA ----------------
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const line1 = formData.get("line1") as string;
    const line2 = formData.get("line2") as string | null;
    const pinCode = Number(formData.get("pinCode"));
    const cityId = formData.get("cityId") as string;

    const profileImage = formData.get("profileImage") as File | null;

    // ---------------- FETCH USER (FOR OLD IMAGE) ----------------
    const existingUser = await prisma.user.findUnique({
      where: { id: user.id },
      include: { userImage: true },
    });

    let uploadedImageId: string | undefined;

    // ---------------- UPLOAD IMAGE ----------------
    if (profileImage) {
      const { url, fileId } = await uploadImage(
        profileImage,
        existingUser?.userImage?.fileId
      );

      const image = await prisma.image.create({
        data: {
          url,
          fileId,
        },
      });

      uploadedImageId = image.id;
    }

    // ---------------- UPDATE USER ----------------
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        phone,
        ...(uploadedImageId && {
          userImage: {
            connect: { id: uploadedImageId },
          },
        }),
      },
    });

    // ---------------- FETCH PARTNER PROFILE ----------------
    const profile = await prisma.partnerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!profile) {
      return NextResponse.json(
        { success: false, message: "Partner profile not found" },
        { status: 404 }
      );
    }

    // ---------------- ADDRESS UPDATE (EMBEDDED) ----------------
    // Since PartnerAddress is a composite type in MongoDB, we update it via PartnerProfile
    const updatedAddresses = [...profile.addresses];
    const currentAddressIndex = updatedAddresses.findIndex(a => a.type === "CURRENT");

    const newAddress = {
      type: "CURRENT",
      line1,
      line2,
      pinCode,
      cityId,
    };

    if (currentAddressIndex >= 0) {
      updatedAddresses[currentAddressIndex] = newAddress;
    } else {
      updatedAddresses.push(newAddress);
    }

    await prisma.partnerProfile.update({
      where: { id: profile.id },
      data: {
        addresses: updatedAddresses as any,
      },
    });

    // ---------------- SUCCESS ----------------
    return NextResponse.json({
      success: true,
      message: "Personal profile updated successfully",
    });
  } catch (error) {
    return handlePrismaError(error, "PARTNER PERSONAL UPDATE ERROR:");
  }
}
