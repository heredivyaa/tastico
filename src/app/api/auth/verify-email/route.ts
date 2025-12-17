// /app/api/auth/verify-email/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { createToken } from "@/app/utils/helpers/tokenHelper";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    // ---------------- VALIDATION ----------------
    if (!email || !otp) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and OTP are required",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- FETCH LATEST OTP ----------------
    const record = await prisma.oTP.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });

    if (!record) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP not found or expired",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- OTP MATCH ----------------
    if (record.otp !== otp) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid OTP",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- OTP EXPIRY (10 min) ----------------
    const diffSeconds =
      (Date.now() - record.createdAt.getTime()) / 1000;

    if (diffSeconds > 600) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP expired",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- VERIFY USER ----------------
    const user = await prisma.user.update({
      where: { email },
      data: { isEmailVerified: true },
    });

    // ---------------- ENSURE CUSTOMER PROFILE ----------------
    const existingCustomerProfile =
      await prisma.customerProfile.findUnique({
        where: { userId: user.id },
      });

    if (!existingCustomerProfile) {
      await prisma.customerProfile.create({
        data: { userId: user.id },
      });
    }

    // ---------------- CREATE AUTH TOKEN ----------------
    const token = await createToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });

    // ---------------- SUCCESS RESPONSE ----------------
    const res = NextResponse.json(
      {
        success: true,
        message: "Email verified successfully",
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      },
      { status: 200 }
    );

    // ---------------- AUTH COOKIE ----------------
    res.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return res;
  } catch (error) {
    return handlePrismaError(error, "Verify Email Route");
  }
}
