import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export async function GET(req: Request) {
  try {
    const user = await getUserFromToken();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);

    const status = searchParams.get("status");
    const assigned = searchParams.get("assigned"); // "true" | "false"
    const service = searchParams.get("service");
    const search = searchParams.get("search");
    const fromDate = searchParams.get("fromDate");
    const toDate = searchParams.get("toDate");

    // ---------------- WHERE CLAUSE ----------------
    const where: any = {};

    if (status) where.status = status;
    if (service) where.serviceCategory = service;

    // 📅 DATE FILTER
    if (fromDate || toDate) {
      where.bookingDate = {
        ...(fromDate && { gte: new Date(fromDate) }),
        ...(toDate && { lte: new Date(toDate) }),
      };
    }

    // 👤 ASSIGNED FILTER
    if (assigned === "true") {
      where.bookingPartners = { some: {} };
    }

    if (assigned === "false") {
      where.bookingPartners = { none: {} };
    }

    // 🔍 SEARCH (name / phone)
    if (search) {
      where.customer = {
        user: {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { phone: { contains: search } },
          ],
        },
      };
    }

    // ---------------- QUERY ----------------
    const bookings = await prisma.booking.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        city: true,
        customer: {
          include: {
            user: {
              select: { name: true, phone: true },
            },
          },
        },
        bookingPartners: {
          include: {
            partner: {
              include: {
                user: { select: { name: true } },
              },
            },
          },
        },
      },
    });

    return sendResponse({
      success: true,
      data: bookings,
      message: "Bookings fetched successfully",
    });
  } catch (err) {
    return handlePrismaError(err);
  }
}
