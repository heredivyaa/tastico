// api/admin/dashboard/users/get/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { isAdmin } from "@/lib/isAdmin";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(
  req: Request,
  context:any
) {
  try {
    const {id}=await context.params;
    // ---------------- AUTH ----------------
    // ---------------- AUTH CHECK ----------------
        const isadmin = await isAdmin();
        if (!isadmin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
        }


    // ---------------- USER ----------------
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        isEmailVerified: true,
        isPhoneVerified: true,
        createdAt: true,
        customerProfile: {
          select: {
            id: true,
            address: true,
            createdAt: true,
          },
        },
      },
    });

    if (!user || user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data:{user},
    });
  } catch (error) {
    return handlePrismaError(error,"Get user error:")
  }
}
