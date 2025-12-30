import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { BookingStatus } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  context:any
) {
  try{
    const {id}=await context.params;

    await prisma.booking.update({
    where: { id: id },
    data: { status: BookingStatus.COMPLETED },
  });

  return NextResponse.json({ success: true ,data:{}});

  }catch(error){
    return handlePrismaError(error,"Complete Booking Failed");
  }
}
