import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";
import { isAdmin } from "@/lib/isAdmin";

export async function GET(req: Request) {
  try {
    const admin = await isAdmin();
        if (!admin) {
          return sendResponse({
            success: false,
            message: "Access denied. Admins only.",
            status: 403,
          });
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

    // 🔍 SEARCH (booking id / name / phone)
    if (search) {
      // Check if the search looks like a MongoDB ObjectId (24 hex chars)
      const isObjectId = /^[a-f\d]{24}$/i.test(search.trim());

      if (isObjectId) {
        // Direct booking ID lookup
        where.id = search.trim();
      } else {
        // Search by customer name or phone
        where.customer = {
          user: {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { phone: { contains: search } },
            ],
          },
        };
      }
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
