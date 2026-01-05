import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET(req: Request) {
  try {
    // ---------------- AUTH ----------------
    const user = await getUserFromToken(); // can be null

    const { searchParams } = new URL(req.url);
    const cityId = searchParams.get("cityId") || undefined;

    const partners = await prisma.partnerProfile.findMany({
      where: {
        isPartnerApproved: true,
        ...(cityId && {
          addresses: {
            some: { cityId },
          },
        }),
      },

      orderBy: {
        createdAt: "desc",
      },

      select: {
        // ---------------- BASIC PROFILE ----------------
        id: true,
        yearsOfExperience: true,
        expertise: true,
        serviceCategories: true,
        createdAt: true,

        // ---------------- USER ----------------
        user: {
          select: {
            name: true,
            userImage: {
              select: { url: true },
            },
          },
        },

        // ---------------- ADDRESSES ----------------
        addresses: {
          select: {
            type: true,
            line1: true,
            line2: true,
            pinCode: true,
            city: {
              select: {
                id: true,
                name: true,
                district: true,
                state: true,
              },
            },
          },
        },

        // ---------------- SKILLS ----------------
        skills: {
          select: {
            category: true,
            detail: true,
          },
        },

        // ---------------- RATINGS ----------------
        ratings: {
          select: {
            rating: true,
          },
        },

        // ---------------- CART (🔥 SIMPLE & FAST) ----------------
        cartItems: user
          ? {
              where: {
                userId: user.id,
                type: "PARTNER",
              },
              select: {
                quantity: true,
              },
            }
          : false,
      },
    });

    // ---------------- FORMAT RESPONSE ----------------
    const formattedPartners = partners.map((partner) => {
      const totalRatings = partner.ratings.length;

      const avgRating =
        totalRatings > 0
          ? (
              partner.ratings.reduce(
                (sum, r) => sum + r.rating,
                0
              ) / totalRatings
            ).toFixed(1)
          : null;

      const cartItem = partner.cartItems?.[0];

      return {
        id: partner.id,
        yearsOfExperience: partner.yearsOfExperience,
        expertise: partner.expertise,
        serviceCategories: partner.serviceCategories,
        createdAt: partner.createdAt,

        user: partner.user,
        addresses: partner.addresses,
        skills: partner.skills,

        ratingSummary: {
          average: avgRating,
          count: totalRatings,
        },

        // 🔥 CART FLAGS (WHAT YOU WANTED)
        alreadyInCart: !!cartItem,
        cartQuantity: cartItem?.quantity ?? 0,
      };
    });

    return NextResponse.json({
      success: true,
      message: "Partners fetched successfully",
      data: {
        partners: formattedPartners,
      },
    });
  } catch (error) {
    return handlePrismaError(error, "Error get partner list Route");
  }
}
