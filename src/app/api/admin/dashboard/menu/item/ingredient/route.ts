import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";

export async function GET(req: Request) {
    try {
        // 🔐 Auth
        const user = await getUserFromToken();
        if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
            return NextResponse.json(
                { success: false, message: "Admin access only" },
                { status: 403 }
            );
        }

        const { searchParams } = new URL(req.url);
        const menuItemId = searchParams.get("menuItemId");

        if (!menuItemId) {
            return NextResponse.json(
                { success: false, message: "menuItemId is required" },
                { status: 400 }
            );
        }

        const ingredients = await prisma.menuIngredient.findMany({
            where: { menuItemId },
            include: {
                ingredient: true, // name, baseUnit, price
            },
            orderBy: {
                ingredient: {
                    name: "asc",
                },
            }
        }
        );

        return NextResponse.json({
            success: true,
            data: ingredients,
        });
    } catch (error) {
        return handlePrismaError(error, "Failed to fetch ingredients");
    }
}
