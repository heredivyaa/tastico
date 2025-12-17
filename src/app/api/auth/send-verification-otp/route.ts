import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { transporter } from "@/app/utils/mailer";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { z } from "zod";

// ---------------------------------------------------
// ZOD VALIDATION SCHEMA
// ---------------------------------------------------
const resendOtpSchema = z.object({
  email: z.string().email("Invalid email format"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ---------------- VALIDATION ----------------
    const parsed = resendOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid input data",
          data: {
            errors: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const { email } = parsed.data;

    // ---------------- USER EXISTS ----------------
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
          data: {},
        },
        { status: 404 }
      );
    }

    // ---------------- ALREADY VERIFIED ----------------
    if (user.isEmailVerified) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is already verified",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- OTP GENERATION ----------------
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const existingOtp = await prisma.oTP.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });

    if (existingOtp) {
      await prisma.oTP.update({
        where: { id: existingOtp.id },
        data: {
          otp,
          createdAt: new Date(),
        },
      });
    } else {
      await prisma.oTP.create({
        data: { email, otp },
      });
    }

    // ---------------- SEND EMAIL ----------------
    await transporter.sendMail({
      to: email,
      subject: "Resend Email Verification OTP",
      html: `
        <h2>Your Verification OTP</h2>
        <p style="font-size:20px; font-weight:bold;">${otp}</p>
        <p>This OTP is valid for 10 minutes.</p>
      `,
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "OTP sent successfully",
        data: {},
      },
      { status: 200 }
    );
  } catch (error) {
    return handlePrismaError(error, "Resend OTP Route");
  }
}
