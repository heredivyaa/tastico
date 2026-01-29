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
  identifier: z.string().min(3, "Email or phone is required"),
  password: z.string().min(1, "Password is required"),
});


export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ---------------- VALIDATION ----------------
    const parsed = loginSchema.safeParse(body);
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

    const { identifier, password } = parsed.data;

    // detect email vs phone
    const isEmail = identifier.includes("@");

    // ---------------- FIND USER ----------------
    const user = await prisma.user.findFirst({
      where: isEmail
        ? { email: identifier }
        : { phone: identifier },
      include: {
        customerProfile: true,
        partnerProfile: true,
      },
    });


    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or phone",
          data: {},
        },
        { status: 401 }
      );
    }

    // ---------------- EMAIL VERIFIED ----------------
    if (isEmail && !user.isEmailVerified) {
      return NextResponse.json(
        {
          success: false,
          message: "Please verify your email first",
          data: {},
        },
        { status: 400 }
      );
    }


    // ---------------- PASSWORD CHECK ----------------
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid password please try again",
          data: {},
        },
        { status: 401 }
      );
    }

    // ---------------- CREATE TOKEN ----------------
    const token = await createToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });

    // ---------------- SUCCESS RESPONSE ----------------
    const res = NextResponse.json(
      {
        success: true,
        message: "Login successful",
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            customerProfile: user.customerProfile,
            partnerProfile: user.partnerProfile,
          },
        },
      },
      { status: 200 }
    );

    // ---------------- COOKIE ----------------
    res.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return res;
  } catch (error) {
    return handlePrismaError(error, "Login User Route");
  }
}
