import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

import { STATE_NAMES, StateName } from "@/types/prisma-enums";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(req: Request, { params }: any) {
  try {
    // ----------------------------
    // AUTH CHECK
    // ----------------------------
    const authUser = await getUserFromToken();
    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access Denied: Admins Only" },
        { status: 403 }
      );
    }

    const { id } = params;

    // ----------------------------
    // READ BODY
    // ----------------------------
    const { state, district, name, image } = await req.json();

    // ----------------------------
    // FETCH EXISTING CITY
    // ----------------------------
    const existingCity = await prisma.city.findUnique({
      where: { id },
      include: { image: true }, // required for deleting or updating image
    });

    if (!existingCity) {
      return NextResponse.json(
        { error: "City not found" },
        { status: 404 }
      );
    }

    // ----------------------------
    // VALIDATE STATE (IF PROVIDED)
    // ----------------------------
    let stateEnum: StateName | undefined = undefined;

    if (state !== undefined) {
      if (!STATE_NAMES.includes(state)) {
        return NextResponse.json(
          { error: `Invalid state name: ${state}` },
          { status: 400 }
        );
      }
      stateEnum = state as StateName;
    }

    // ----------------------------
    // CHECK DUPLICATE NAME + DISTRICT + STATE
    // ----------------------------
    if (name || district || stateEnum) {
      const duplicate = await prisma.city.findFirst({
        where: {
          NOT: { id },
          name: name ?? existingCity.name,
          district: district ?? existingCity.district,
          state: stateEnum ?? (existingCity.state as StateName),
        },
      });

      if (duplicate) {
        return NextResponse.json(
          { error: "City already exists in this district/state" },
          { status: 400 }
        );
      }
    }

    // ----------------------------
    // HANDLE IMAGE UPDATE
    // ----------------------------
    let imageId = existingCity.imageId;

    if (image) {
      const prevFileId = existingCity.image?.fileId || null;

      const uploaded = await uploadImage(image, prevFileId);

      if (existingCity.imageId) {
        // Update existing image
        await prisma.image.update({
          where: { id: existingCity.imageId },
          data: {
            url: uploaded.url,
            fileId: uploaded.fileId,
          },
        });
      } else {
        // Create new image
        const createdImage = await prisma.image.create({
          data: {
            url: uploaded.url,
            fileId: uploaded.fileId,
          },
        });

        imageId = createdImage.id;
      }
    }

    // ----------------------------
    // UPDATE CITY
    // ----------------------------
    const updatedCity = await prisma.city.update({
      where: { id },
      data: {
        name: name ?? existingCity.name,
        district: district ?? existingCity.district,
        state: stateEnum ?? existingCity.state,
        imageId,
      },
    });

    return NextResponse.json(
      { success: true, city: updatedCity },
      { status: 200 }
    );
  } catch (err) {
    return handlePrismaError(err, "Update City Route");
  }
}
