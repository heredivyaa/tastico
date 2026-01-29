// src/app/api/admin/dashboard/manage-admins/make-admin/route.ts
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUserFromToken } from "@/lib/getUserFromToken";
import prisma from "@/lib/prisma";


export async function POST(req: NextRequest) {
  try {
    /* ----------------------------------------
       1. AUTHORIZATION (ADMIN ONLY)
    ---------------------------------------- */
    const authUser = await getUserFromToken();

    if (!authUser || authUser.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { message: "Unauthorized ,Only Super Admin Can do it" },
        { status: 403 }
      );
    }


    /* ----------------------------------------
       2. BODY VALIDATION
    ---------------------------------------- */
    const { name, email, password, phone } = await req.json();

    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    /* ----------------------------------------
       3. CHECK DUPLICATES
    ---------------------------------------- */
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email or phone already exists" },
        { status: 409 }
      );
    }

    /* ----------------------------------------
       4. HASH PASSWORD
    ---------------------------------------- */
    const hashedPassword = await bcrypt.hash(password, 10);

    /* ----------------------------------------
       5. CREATE ADMIN
    ---------------------------------------- */
    const admin = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        role: "ADMIN",
        isEmailVerified: true,
        isPhoneVerified: true,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    /* ----------------------------------------
       6. AUDIT LOG (OPTIONAL BUT GOOD)
    ---------------------------------------- */
    await prisma.auditLog.create({
      data: {
        userId: authUser.id,
        action: "CREATE_ADMIN",
        meta: { createdAdminId: admin.id },
      },
    });

    return NextResponse.json(
      { message: "Admin created successfully", admin },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create admin error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
