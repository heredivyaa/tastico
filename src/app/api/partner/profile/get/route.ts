// api/partner/profile/get/route.ts 
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET() {
    try {
        // -----------------------------
        // AUTH CHECK
        // -----------------------------
        const user = await getUserFromToken();

        if (!user) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        if (user.role !== "PARTNER") {
            return NextResponse.json(
                { success: false, message: "Access denied" },
                { status: 403 }
            );
        }

        // -----------------------------
        // FETCH PARTNER PROFILE
        // -----------------------------
        const profile = await prisma.partnerProfile.findUnique({
            where: {
                userId: user.id,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        userImage: {
                            select: { url: true },
                        },
                    },
                },

                documents: {
                    include: {
                        aadhaarFront: { select: { url: true } },
                        aadhaarBack: { select: { url: true } },
                        certificationImage: { select: { url: true } },
                    },
                },

                partnerRegistration: {
                    include: {
                        payment: true,
                    },
                },

                ratings: {
                    include: {
                        review: true,
                    },
                },

                staff: true,

                updateRequests: {
                    orderBy: { createdAt: "desc" },
                },

                assignedPartners: {
                    include: {
                        booking: {
                            select: {
                                id: true,
                                bookingDate: true,
                                status: true,
                                totalAmount: true,
                            },
                        },
                    },
                },
            },
        });

        if (!profile) {
            return NextResponse.json(
                { success: false, message: "Partner profile not found" },
                { status: 404 }
            );
        }

        // -----------------------------
        // MANUAL CITY RESOLUTION
        // -----------------------------
        const allCityIds = Array.from(new Set(profile.addresses.map((a: any) => a.cityId)));
        const citiesResolved = await prisma.city.findMany({
            where: { id: { in: allCityIds } },
            select: {
                id: true,
                name: true,
                district: true,
                state: true,
                image: { select: { url: true } },
            },
        });
        const cityMap = Object.fromEntries(citiesResolved.map((c) => [c.id, c]));

        const formattedProfile = {
            ...profile,
            addresses: profile.addresses.map((addr: any) => ({
                ...addr,
                city: cityMap[addr.cityId] || null,
            })),
        };

        // -----------------------------
        // SUCCESS RESPONSE
        // -----------------------------
        return NextResponse.json({
            success: true,
            message: "Partner profile fetched successfully",
            data: { profile: formattedProfile },
        });
    } catch (error) {
        return handlePrismaError(error, "PARTNER PROFILE GET ERROR:")
    }
}
