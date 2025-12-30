import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { otp } = await req.json();

  const record = await prisma.bookingOTP.findUnique({
    where: { bookingId: params.id },
  });

  if (!record || record.completionOTP !== otp || record.completionUsed) {
    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
  }

  await prisma.bookingOTP.update({
    where: { bookingId: params.id },
    data: { completionUsed: true },
  });

  return NextResponse.json({ success: true });
}
