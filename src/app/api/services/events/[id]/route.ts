import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { sendResponse } from "@/app/utils/sendResponse";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(
  _: Request,
   context: any 
) {
  try {
    const {id }= await context.params;

    if (!id) {
      return NextResponse.json(
        { error: "Event ID required" },
        { status: 400 }
      );
    }

    const event = await prisma.eventType.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        price: true,
        description: true,
        image: {
          select: { url: true },
        },
      },
    });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    return sendResponse({
      data:event,
      message:'Event fetch successfully',
      status:200,
      success:true,
    })
  } catch (error) {
    return handlePrismaError(error,"Event detail error:")
  }
}
