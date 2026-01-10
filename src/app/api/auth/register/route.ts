import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { transporter } from "@/app/utils/mailer";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { z } from "zod";
import { sendResponse } from "@/app/utils/sendResponse";

/* ---------------- ZOD SCHEMA ---------------- */
const registerSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(10),
  password: z.string().min(6),
});

/* ---------------- OTP UTILITY ---------------- */
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    /* ---------------- VALIDATION ---------------- */
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid input data",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, password } = parsed.data;

    /* ---------------- CHECK EXISTING USER ---------------- */
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    /* =====================================================
       CASE 1: USER EXISTS BUT EMAIL NOT VERIFIED
    ===================================================== */
    if (existingUser && !existingUser.isEmailVerified) {
      const otp = generateOTP();

      await prisma.oTP.upsert({
        where: { email },
        update: {
          otp,
          createdAt: new Date(),
        },
        create: {
          email,
          otp,
        },
      });

      await transporter.sendMail({
        to: email,
        subject: "Verify your Email - TASTICO",
        html: `
          <h2>Your OTP is:</h2>
          <h1 style="color:#800020;">${otp}</h1>
          <p>This OTP is valid for 10 minutes.</p>
        `,
      });

      return NextResponse.json(
        {
          success: true,
          message: "Email already registered but not verified. OTP resent.",
          action: "VERIFY_EMAIL",
          redirect: "/auth/verify-email",
        },
        { status: 200 }
      );
    }

    /* =====================================================
       CASE 2: USER EXISTS & EMAIL VERIFIED
    ===================================================== */
    if (existingUser && existingUser.isEmailVerified) {
      return NextResponse.json(
        {
          success: true,
          message: "Email already registered. Please login.",
          action: "LOGIN",
          redirect: "/auth/login",
        },
        { status: 200 }
      );
    }


    /* ---------------- CHECK EXISTING USER with phone no ---------------- */
    const existingUserPhone = await prisma.user.findUnique({
      where: { phone },
    });

    if(existingUserPhone){
      return sendResponse({
        status:400,
        data:{},
        message:'This Phone no Already Registered,Try Another no',
        redirect:'',
        success:true,
      })
    }

    /* =====================================================
       CASE 3: NEW USER REGISTRATION
    ===================================================== */
    const hashedPassword = await bcrypt.hash(password, 10);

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

    const otp = generateOTP();

    await prisma.oTP.upsert({
      where: { email },
      update: {
        otp,
        createdAt: new Date(),
      },
      create: {
        email,
        otp,
      },
    });

    await transporter.sendMail({
      to: email,
      subject: "Verify your Email - TASTICO",
      html: `
        <h2>Your OTP is:</h2>
        <h1 style="color:#800020;">${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully. OTP sent to email.",
        action: "VERIFY_EMAIL",
        redirect: "/auth/verify-email",
        data: {
          userId: newUser.id,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handlePrismaError(error, "REGISTER_USER_ROUTE");
  }
}
