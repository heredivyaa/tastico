// lib/getUserFromToken.ts
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import { verifyToken } from "@/app/utils/helpers/tokenHelper";

export async function getUserFromToken() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;

    if (!token) return null;

    const payload = await verifyToken(token);
    if (!payload?.id) return null;

    const user = await prisma.user.findUnique({
      where: { id: payload.id as string },
      include: {
        // CUSTOMER
        customerProfile: {
          include: {
            address: true, // ✔ matches schema (NO city)
          },
        },

        // PARTNER
        partnerProfile: {
          include: {
            addresses: {
              include: { city: true }, // ✔ matches schema
            },
            documents: true,
            skills: true,
          },
        },

        userImage: true, // ✔ for profile picture
      },
    });

    return user;
  } catch (error) {
    console.error('Error in getUserFromToken:', error instanceof Error ? error.message : 'Unknown error');
    return null;
  }
}
