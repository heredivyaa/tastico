import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { STATE_NAMES, StateName } from "@/types/prisma-enums";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function PUT(
  req: Request,
  context: any
) {
  try {
    // ---------------- AUTH CHECK ----------------
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied. Admins only.",
          data: {},
        },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    // ---------------- REQUEST BODY ----------------
    const { state, district, name, image } = await req.json();

    // ---------------- FETCH EXISTING CITY ----------------
    const existingCity = await prisma.city.findUnique({
      where: { id },
      include: { image: true },
    });

    if (!existingCity) {
      return NextResponse.json(
        {
          success: false,
          message: "City not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- VALIDATE STATE ----------------
    let stateEnum: StateName | undefined;

    if (state !== undefined) {
      if (!STATE_NAMES.includes(state)) {
        return NextResponse.json(
          {
            success: false,
            message: `Invalid state name: ${state}`,
            data: {},
          },
          { status: 400 }
        );
      }
      stateEnum = state as StateName;
    }

    // ---------------- DUPLICATE CHECK ----------------
    if (name || district || stateEnum) {
      const duplicate = await prisma.city.findFirst({
        where: {
          NOT: { id },
          name: name ?? existingCity.name,
          district: district ?? existingCity.district,
          state: stateEnum ?? existingCity.state,
        },
      });

      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            message: "City already exists in this district and state.",
            data: {},
          },
          { status: 409 }
        );
      }
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId = existingCity.imageId;

    if (image && image.startsWith("data:image")) {
      const prevFileId = existingCity.image?.fileId ?? null;
      const uploaded = await uploadImage(image, prevFileId);

      if (existingCity.imageId) {
        await prisma.image.update({
          where: { id: existingCity.imageId },
          data: {
            url: uploaded.url,
            fileId: uploaded.fileId,
          },
        });
      } else {
        const createdImage = await prisma.image.create({
          data: {
            url: uploaded.url,
            fileId: uploaded.fileId,
          },
        });
        imageId = createdImage.id;
      }
    }

    // ---------------- UPDATE CITY ----------------
    const updatedCity = await prisma.city.update({
      where: { id },
      data: {
        name: name ?? existingCity.name,
        district: district ?? existingCity.district,
        state: stateEnum ?? existingCity.state,
        imageId,
      },
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "City updated successfully.",
        data: {
          city: updatedCity,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Update City Route");
  }
}
