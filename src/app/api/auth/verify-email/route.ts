// /app/api/auth/verify-email/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { createToken } from "@/app/utils/helpers/tokenHelper";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    if (!email || !otp) {
      return NextResponse.json(
        { error: "Email and OTP are required" },
        { status: 400 }
      );
    }

    // ✔ FIX: Use findFirst (email is NOT unique in your schema)
    const record = await prisma.oTP.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" }, // always take latest OTP
    });

    if (!record) {
      return NextResponse.json(
        { error: "OTP not found or expired" },
        { status: 400 }
      );
    }

    // Check OTP match
    if (record.otp !== otp) {
      return NextResponse.json(
        { error: "Invalid OTP" },
        { status: 400 }
      );
    }

    // Check OTP expiry (10 minutes)
    const diffSeconds = (Date.now() - record.createdAt.getTime()) / 1000;
    if (diffSeconds > 600) {
      return NextResponse.json(
        { error: "OTP expired" },
        { status: 400 }
      );
    }

    // Mark user email as verified
    const user = await prisma.user.update({
      where: { email },
      data: { isEmailVerified: true },
    });

    // Create CustomerProfile if missing
    const existingCustomerProfile = await prisma.customerProfile.findUnique({
      where: { userId: user.id },
    });

    if (!existingCustomerProfile) {
      await prisma.customerProfile.create({
        data: { userId: user.id },
      });
    }

    // Generate auth token
    const token = await createToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });

    const res = NextResponse.json({
      success: true,
      message: "Email verified successfully",
      user,
    });

    // Set secure auth cookie
    res.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return res;
  } catch (err: any) {
    console.error("Verify Email Error:", err);
    return handlePrismaError(err, "Verify Email Route");
  }
}
