// src/api/app/admin/dashboard/manage-admins/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  try {
    /* ----------------------------------------
       AUTHORIZATION (ADMIN ONLY)
    ---------------------------------------- */
    const authUser = await getUserFromToken();

    if (
      !authUser ||
      (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")
    ) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 403 }
      );
    }


    /* ----------------------------------------
       GET ALL ADMINS + SUPER ADMINS
    ---------------------------------------- */
    const admins = await prisma.user.findMany({
      where: {
        role: {
          in: ["ADMIN", "SUPER_ADMIN"],
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        isEmailVerified: true,
        isPhoneVerified: true,
        createdAt: true,
        role:true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ admins }, { status: 200 });
  } catch (error) {
    console.error("Get admins error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
