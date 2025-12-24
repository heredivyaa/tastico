import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(req: Request) {
  try {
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
        isPartnerApproved: true,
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

        // ---------------- RATINGS SUMMARY ----------------
        ratings: {
          select: {
            rating: true,
          },
        },
      },
    });

    // ---------------- RATING CALCULATION ----------------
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

      return {
        ...partner,
        ratingSummary: {
          average: avgRating,
          count: totalRatings,
        },
        ratings: undefined, // remove raw ratings array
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
