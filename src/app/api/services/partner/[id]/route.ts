import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  _: Request,
  context: any
) {
  try {

    const { id } = await context.params;
    console.log('id: - ', id);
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

    if (!partner) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(partner);
  } catch (error) {
    console.error("Partner detail error:", error);
    return NextResponse.json(
      { error: "Failed to load partner profile" },
      { status: 500 }
    );
  }
}
