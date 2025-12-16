import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/app/utils/uploader";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(req: Request) {
  try {
    const authUser = await getUserFromToken();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const form = await req.formData();

    // -------------------------------------
    // BASIC FIELDS
    // -------------------------------------
    const name = form.get("name") as string | null;
    const phone = form.get("phone") as string | null;

    const line1 = form.get("line1") as string | null;
    const line2 = form.get("line2") as string | null;
    const pinCodeRaw = form.get("pinCode") as string | null;

    const pinCode = pinCodeRaw ? Number(pinCodeRaw) : null;
    if (pinCodeRaw && Number.isNaN(pinCode)) {
      return NextResponse.json(
        { error: "Pin code must be a number" },
        { status: 400 }
      );
    }

    // -------------------------------------
    // OPTIONAL IMAGE UPLOAD
    // -------------------------------------
    const imageFile = form.get("image") as File | null;
    let uploadedImage = null;

    if (imageFile) {
      uploadedImage = await uploadImage(imageFile,authUser?.userImage?.fileId); // must return fileId + url
    }

    // -------------------------------------
    // UPDATE USER
    // -------------------------------------
    const userUpdate: any = {};
    if (name) userUpdate.name = name;
    if (phone) userUpdate.phone = phone;

    if (uploadedImage) {
      userUpdate.userImage = {
        upsert: {
          create: {
            fileId: uploadedImage.fileId,
            url: uploadedImage.url,
          },
          update: {
            fileId: uploadedImage.fileId,
            url: uploadedImage.url,
          },
        },
      };
    }

    await prisma.user.update({
      where: { id: authUser.id },
      data: userUpdate,
    });

    // -------------------------------------
    // UPDATE OR CREATE ADDRESS
    // -------------------------------------
    const customer = await prisma.customerProfile.findUnique({
      where: { userId: authUser.id },
      include: { address: true },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Customer profile not found" },
        { status: 404 }
      );
    }

    if (customer.address) {
      // Update existing address
      await prisma.address.update({
        where: { id: customer.address.id },
        data: {
          ...(line1 !== null && { line1 }),
          ...(line2 !== null && { line2 }),
          ...(pinCode !== null && { pinCode }),
        },
      });
    } else {
      // Create new address
      const newAddress = await prisma.address.create({
        data: {
          line1: line1 || "",
          line2: line2 || "",
          pinCode: pinCode ?? 0,
        },
      });

      await prisma.customerProfile.update({
        where: { id: customer.id },
        data: { addressId: newAddress.id },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (err) {
    return handlePrismaError(err, "UPDATE_PROFILE_ERROR Route");
  }
}
