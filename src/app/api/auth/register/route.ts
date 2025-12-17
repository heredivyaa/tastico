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

    // ---------------- VALIDATION ----------------
    const parsed = registerSchema.safeParse(body);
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

    const { name, email, phone, password } = parsed.data;

    // ---------------- DUPLICATE CHECKS ----------------
    if (await prisma.user.findUnique({ where: { email } })) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already exists",
          data: {},
        },
        { status: 400 }
      );
    }

    if (await prisma.user.findUnique({ where: { phone } })) {
      return NextResponse.json(
        {
          success: false,
          message: "Phone already exists",
          data: {},
        },
        { status: 400 }
      );
    }

    // ---------------- PASSWORD HASH ----------------
    const hashedPassword = await bcrypt.hash(password, 10);

    // ---------------- CREATE USER ----------------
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

    // ---------------- OTP GENERATION ----------------
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const existingOtp = await prisma.oTP.findFirst({
      where: { email },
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
      subject: "Verify your Email - TASTICO",
      html: `
        <h2>Your OTP is:</h2>
        <h1 style="color:#ff4d4d;">${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
      `,
    });

    // ---------------- SUCCESS RESPONSE ----------------
    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully. OTP sent to your email.",
        data: {
          userId: newUser.id,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "Register User Route");
  }
}
