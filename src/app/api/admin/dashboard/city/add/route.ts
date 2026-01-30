import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { STATE_NAMES, StateName } from "@/types/prisma-enums";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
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

    // ---------------- REQUEST BODY ----------------
    const { state, district, name, image } = await req.json();

    if (!state || !district || !name) {
      return NextResponse.json(
        {
          success: false,
          message: "State, district and city name are required.",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- ENUM VALIDATION ----------------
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

    const stateEnum = state as StateName;

    // ---------------- DUPLICATE CHECK ----------------
    const exists = await prisma.city.findFirst({
      where: {
        name,
        district,
        state: stateEnum,
      },
    });

    if (exists) {
      return NextResponse.json(
        {
          success: false,
          message: "City already exists in this district and state.",
          data: {},
        },
        { status: 409 }
      );
    }

    // ---------------- IMAGE HANDLING ----------------
    let imageId: string | null = null;

    if (image) {
      const uploaded = await uploadImage(image, null);

      const createdImage = await prisma.image.create({
        data: {
          url: uploaded.url,
          fileId: uploaded.fileId,
        },
      });

      imageId = createdImage.id;
    }

    // ---------------- CREATE CITY ----------------
    const city = await prisma.city.create({
      data: {
        name,
        district,
        state: stateEnum,
        imageId,
      },
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "City created successfully.",
        data: {
          city,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "City Create Route");
  }
}
