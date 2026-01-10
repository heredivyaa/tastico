import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { z } from "zod";
import { sendResponse } from "@/app/utils/sendResponse";

/* ---------------- ZOD SCHEMA ---------------- */
const resetPasswordSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
  newPassword: z.string().min(6),
  confirmPassword: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = resetPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return sendResponse({
        success: false,
        message: "Invalid input",
        status: 400,
      });
    }

    const { email, otp, newPassword, confirmPassword } = parsed.data;

    /* ---------------- PASSWORD MATCH ---------------- */
    if (newPassword !== confirmPassword) {
      return sendResponse({
        success: false,
        message: "Passwords do not match",
        status: 400,
      });
    }

    /* ---------------- FETCH LATEST OTP ---------------- */
    const record = await prisma.oTP.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });

    if (!record) {
      return sendResponse({
        success: false,
        message: "OTP not found or expired",
        status: 400,
      });
    }

    /* ---------------- OTP MATCH ---------------- */
    if (record.otp !== otp) {
      return sendResponse({
        success: false,
        message: "Invalid OTP",
        status: 400,
      });
    }

    /* ---------------- OTP EXPIRY (10 min) ---------------- */
    const diffSeconds =
      (Date.now() - record.createdAt.getTime()) / 1000;

    if (diffSeconds > 600) {
      return sendResponse({
        success: false,
        message: "OTP expired",
        status: 400,
      });
    }

    /* ---------------- UPDATE PASSWORD ---------------- */
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword },
    });

    /* ---------------- CLEAN UP OTP ---------------- */
    await prisma.oTP.deleteMany({
      where: { email },
    });

    return sendResponse({
      success: true,
      message: "Password reset successfully",
      redirect: "/auth/login",
    });
  } catch (error) {
    return handlePrismaError(error, "FORGET_PASSWORD_RESET");
  }
}
