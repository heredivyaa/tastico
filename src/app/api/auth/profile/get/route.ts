import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

// validation schema
const authUserSchema = z.object({
  id: z.string().min(1),
});

export async function GET() {
  try {
    // -----------------------------------------
    // 1️⃣ AUTH CHECK
    // -----------------------------------------
    const authUser = await getUserFromToken();

    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const parsed = authUserSchema.safeParse(authUser);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid user token",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 401 }
      );
    }

    // -----------------------------------------
    // 2️⃣ FETCH USER + CUSTOMER + PARTNER DATA
    // -----------------------------------------
    const user = await prisma.user.findUnique({
      where: { id: authUser.id },
      include: {
        // 🧍 Customer Profile (for normal users)
        customerProfile: {
          include: {
            address: {
              include: { city: true },
            },
            bookings: true,
            ratings: true,
          },
        },

        // 👨‍🍳 Partner Profile (for partners and applicants)
        partnerProfile: {
          include: {
            documents: {
              include: {
                aadhaarFront: true,       // correct relation → AadhaarFrontImage
                aadhaarBack: true,        // correct relation → AadhaarBackImage
                certificationImage: true, // correct relation → CertificationImage
              },
            },
            addresses: {
              include: { city: true },
            },
            skills: true,
            partnerRegistration: true,  // approval status + payment
            menuItems: true,
            ingredientRequests: true,
            staff: true,
            updateRequests: true,
            ratings: true,
          },
        },

        // Global user-level relations
        userImage: true,
        notifications: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Profile fetched successfully",
      user,
    });
  } catch (error: any) {
    console.error("GET PROFILE ERROR:", error);
    return handlePrismaError(error, "Get Profile Route");
  }
}
