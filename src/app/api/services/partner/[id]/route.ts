import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  _: Request,
  context: any
) {
  try {

    const { id } = await context.params;
    const partner = await prisma.partnerProfile.findFirst({
      where: {
        id: id,
        isPartnerApproved: true,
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
            authoredMenuItems: {
              select: {
                id: true,
                name: true,
                image: {
                  select: { url: true },
                },
              },
            },
          },
        },

        // ---------------- ADDRESSES ----------------
        addresses: true,

        // ---------------- SKILLS ----------------
        skills: true,

        // ---------------- RATINGS SUMMARY ----------------
        ratings: {
          select: {
            rating: true,
          },
        },

        // ---------------- BOOKINGS DONE ----------------
        assignedPartners: {
          where: {
            booking: {
              status: "COMPLETED",
            },
          },
          select: {
            id: true,
          },
        },
      },
    });

    if (!partner) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }

    // ---------------- MANUAL CITY RESOLUTION ----------------
    const allCityIds = Array.from(new Set(partner.addresses.map((a: any) => a.cityId)));
    const citiesResolved = await prisma.city.findMany({
      where: { id: { in: allCityIds } },
      select: { id: true, name: true, district: true, state: true },
    });
    const cityMap = Object.fromEntries(citiesResolved.map((c) => [c.id, c]));

    const formattedPartner = {
      ...partner,
      addresses: partner.addresses.map((addr: any) => ({
        ...addr,
        city: cityMap[addr.cityId] || null,
      })),
    };

    return NextResponse.json(formattedPartner);
  } catch (error) {
    console.error("Partner detail error:", error);
    return NextResponse.json(
      { error: "Failed to load partner profile" },
      { status: 500 }
    );
  }
}
