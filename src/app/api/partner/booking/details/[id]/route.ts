import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  context:any
) {
  try{
    const {id}=await context.params;
  const booking = await prisma.booking.findUnique({
    where: { id: id },
    include: {
      customer: { include: { user: true } },
      bookingOtp: true,
      city: true,
    },
  });

  return NextResponse.json({ data: booking });
  }catch(error){
    return handlePrismaError(error,"Fetch Booking Details Failed");
  }
}
