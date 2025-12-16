import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { transporter } from "@/app/utils/mailer";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { z } from "zod";

// ---------------------------------------------------
// ZOD VALIDATION SCHEMA
// ---------------------------------------------------
const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, password } = parsed.data;

    // Check existing email
    if (await prisma.user.findUnique({ where: { email } })) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 });
    }

    // Check existing phone
    if (await prisma.user.findUnique({ where: { phone } })) {
      return NextResponse.json({ error: "Phone already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User + CustomerProfile
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        role: "CUSTOMER",
        isEmailVerified: false,
        isPhoneVerified: false,
        customerProfile: { create: {} },
      },
    });

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ---------------------------------------------------
    // FIXED OTP STORAGE (no unique email needed)
    // ---------------------------------------------------
    const existingOtp = await prisma.oTP.findFirst({
      where: { email },
    });

    if (existingOtp) {
      await prisma.oTP.update({
        where: { id: existingOtp.id },
        data: { otp, createdAt: new Date() },
      });
    } else {
      await prisma.oTP.create({
        data: { email, otp },
      });
    }

    // Send email
    await transporter.sendMail({
      to: email,
      subject: "Verify your Email - TASTICO",
      html: `
        <h2>Your OTP is:</h2>
        <h1 style="color:#ff4d4d;">${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Account created! OTP sent to your email. Please verify.",
      userId: newUser.id,
    });

  } catch (err: any) {
    return handlePrismaError(err, "Register User Route");
  }
}
