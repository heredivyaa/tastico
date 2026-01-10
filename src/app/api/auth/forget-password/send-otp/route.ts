import prisma from "@/lib/prisma";
import { transporter } from "@/app/utils/mailer";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { z } from "zod";
import { sendResponse } from "@/app/utils/sendResponse";

/* ---------------- ZOD SCHEMA ---------------- */
const sendOtpSchema = z.object({
  identifier: z.string().min(3), // email or phone
});

/* ---------------- OTP GENERATOR ---------------- */
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const identifier = searchParams.get("identifier");

    if (!identifier) {
      return sendResponse({
        success: false,
        message: "Identifier is required",
        status: 400,
      });
    }

    /* ---------------- FIND USER ---------------- */
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { phone: identifier }],
      },
    });

    /* ---------------- SECURITY RESPONSE ---------------- */
    // IMPORTANT: Same response whether user exists or not
    if (!user) {
      return sendResponse({
        success: true,
        message: "If account exists, OTP has been sent",
      });
    }

    const otp = generateOTP();

    /* ---------------- SAVE OTP ---------------- */
    await prisma.oTP.upsert({
      where: { email: user.email },
      update: {
        otp,
        createdAt: new Date(),
      },
      create: {
        email: user.email,
        otp,
      },
    });

    /* ---------------- SEND EMAIL ---------------- */
    await transporter.sendMail({
      to: user.email,
      subject: "Reset Password OTP - TASTICO",
      html: `
        <h2>Password Reset OTP</h2>
        <h1 style="color:#800020;">${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
      `,
    });

    return sendResponse({
      success: true,
      message: "If account exists, OTP has been sent",
      redirect: "/auth/forget-password/reset-password",
    });
  } catch (error) {
    return handlePrismaError(error, "FORGET_PASSWORD_SEND_OTP");
  }
}
