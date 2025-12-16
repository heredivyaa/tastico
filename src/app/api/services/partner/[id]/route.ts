import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {

    const {id}=await params;
    console.log('id: - ',id);
    const partner = await prisma.partnerProfile.findFirst({
      where: {
        id: params.id,
        isPartnerApproved: true,
      },
      select: {
        id: true,
        yearsOfExperience: true,
        expertise: true,
        serviceCategories: true,

        user: {
          select: {
            name: true,
            userImage: {
              select: { url: true },
            },
          },
        },

        skills: {
          select: {
            category: true,
            detail: true,
          },
        },

        addresses: {
          select: {
            city: {
              select: { name: true },
            },
          },
        },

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
