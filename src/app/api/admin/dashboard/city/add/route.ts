import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { STATE_NAMES, StateName } from "@/types/prisma-enums";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    const authUser = await getUserFromToken();
    if (!authUser || authUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access Denied: Admins Only" },
        { status: 403 }
      );
    }

    let { state, district, name, image } = await req.json();

    if (!state || !district || !name){
      return NextResponse.json(
        { error: "State, district & city name are required" },
        { status: 400 }
      );
    }

    // ✅ STRICT ENUM CHECK (NO TRANSFORM)
    if (!STATE_NAMES.includes(state)) {
      return NextResponse.json(
        { error: `Invalid state name: ${state}` },
        { status: 400 }
      );
    }

    const stateEnum = state as StateName;

    const exists = await prisma.city.findFirst({
      where: { name, district, state: stateEnum },
    });

    if (exists) {
      return NextResponse.json(
        { error: "City already exists in this district/state" },
        { status: 400 }
      );
    }

    let imageId: string | null = null;

    if (image) {
      const { url, fileId } = await uploadImage(image, null);
      const created = await prisma.image.create({
        data: { url, fileId },
      });
      imageId = created.id;
    }

    const newCity = await prisma.city.create({
      data: {
        name,
        district,
        state: stateEnum,
        imageId,
      },
    });

    return NextResponse.json(
      { success: true, city: newCity },
      { status: 201 }
    );
  } catch (err) {
    return handlePrismaError(err, "City Create Route");
  }
}
