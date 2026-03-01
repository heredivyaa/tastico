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

    const partners = (await prisma.partnerProfile.findMany({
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

      include: {
        user: {
          include: {
            userImage: true,
          },
        },
        ratings: true,
        cartItems: user
          ? {
            where: {
              userId: user.id,
              type: "PARTNER",
            },
          }
          : false,
      },
    })) as any[];

    // ---------------- MANUAL CITY RESOLUTION ----------------
    const allCityIds = Array.from(
      new Set(partners.flatMap((p) => p.addresses.map((a: any) => a.cityId)))
    );
    const citiesResolved = await prisma.city.findMany({
      where: { id: { in: allCityIds } },
      select: { id: true, name: true, district: true, state: true },
    });
    const cityMap = Object.fromEntries(citiesResolved.map((c) => [c.id, c]));

    // ---------------- FORMAT RESPONSE ----------------
    const formattedPartners = partners.map((partner) => {
      const totalRatings = partner.ratings.length;

      const avgRating =
        totalRatings > 0
          ? (
            partner.ratings.reduce((sum: number, r: any) => sum + r.rating, 0) /
            totalRatings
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
        addresses: partner.addresses.map((addr: any) => ({
          ...addr,
          city: cityMap[addr.cityId] || null,
        })),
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
