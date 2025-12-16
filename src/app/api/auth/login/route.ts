import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { createToken } from "@/app/utils/helpers/tokenHelper";

// ------------------------------
// ZOD VALIDATION
// ------------------------------
const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate input
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    // ------------------------------
    // Find user + profiles
    // ------------------------------
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        customerProfile: true,
        partnerProfile: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // ------------------------------
    // Check Email Verification
    // ------------------------------
    if (!user.isEmailVerified) {
      return NextResponse.json(
        { error: "Please verify your email first" },
        { status: 400 }
      );
    }

    // ------------------------------
    // Check Password
    // ------------------------------
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // ------------------------------
    // Create JWT using helper
    // ------------------------------
    const token = await createToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });

    // ------------------------------
    // Response + Cookie
    // ------------------------------
    const res = NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        customerProfile: user.customerProfile,
        partnerProfile: user.partnerProfile,
      },
    });

    res.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return res;

  } catch (error: any) {
    console.error("Login Error:", error);
    return handlePrismaError(error, "Login User Route");
  }
}
