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

    // Validate Input
    const parsed = resendOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email } = parsed.data;

    // ---------------------------------------------------
    // Check User Exists
    // ---------------------------------------------------
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return NextResponse.json(
        { error: "User not found!" },
        { status: 404 }
      );
    }

    // ---------------------------------------------------
    // Prevent Resend if Already Verified
    // ---------------------------------------------------
    if (user.isEmailVerified) {
      return NextResponse.json(
        { error: "Email is already verified!" },
        { status: 400 }
      );
    }

    // ---------------------------------------------------
    // Generate new OTP
    // ---------------------------------------------------
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ---------------------------------------------------
    // FIXED: OTP MODEL HAS NO UNIQUE EMAIL FIELD
    // So we use findFirst + update or create
    // ---------------------------------------------------
    const existingOtp = await prisma.oTP.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });

    if (existingOtp) {
      // update latest OTP
      await prisma.oTP.update({
        where: { id: existingOtp.id },
        data: {
          otp,
          createdAt: new Date(),
        },
      });
    } else {
      // create new OTP record
      await prisma.oTP.create({
        data: {
          email,
          otp,
        },
      });
    }

    // ---------------------------------------------------
    // Send OTP Email
    // ---------------------------------------------------
    await transporter.sendMail({
      to: email,
      subject: "Resend Email Verification OTP",
      html: `
        <h2>Your Verification OTP</h2>
        <p style="font-size:20px; font-weight:bold;">${otp}</p>
        <p>Valid for 10 minutes.</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully!",
    });

  } catch (error: any) {
    return handlePrismaError(error, "Resend OTP Route");
  }
}
