import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(req: Request, { params }: any) {
  try {
    const { id } = params;
    const body = await req.json();

    const { partnerId, adminId } = body;

    await prisma.booking.update({
      where: { id },
      data: {
        assignedById: adminId,
        bookingPartners: {
          create: { partnerId },
        },
      },
    });

    

    return NextResponse.json({ success: true, message: "Partner Assigned!" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
