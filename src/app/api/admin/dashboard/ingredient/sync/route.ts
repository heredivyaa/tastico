// src/app/api/admin/dashboard/ingredient/sync/route.ts

import * as XLSX from "xlsx";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { sendResponse } from "@/app/utils/sendResponse";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const authUser = await getUserFromToken();
    if (!authUser || (authUser.role !== "ADMIN" && authUser.role !== "SUPER_ADMIN")) {
      return sendResponse({
        success: false,
        status: 403,
        message: "Access denied. Admins only",
        data: {},
      });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return sendResponse({
        success: false,
        status: 400,
        message: "Excel file is required",
        data: {},
      });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<any>(sheet);

    let created = 0;
    let updated = 0;

    for (const row of rows) {
      const name = row.name?.trim();
      const baseUnit = row.baseUnit;
      const baseWeight = Number(row.baseWeight);
      const price = Number(row.price);

      if (!name || !["GM", "ML"].includes(baseUnit) || !baseWeight || !price) {
        continue;
      }

      const existing = await prisma.ingredient.findUnique({ where: { name } });

      if (existing) {
        await prisma.ingredient.update({
          where: { id: existing.id },
          data: { baseUnit, baseWeight, price, isActive: true },
        });
        updated++;
      } else {
        await prisma.ingredient.create({
          data: { name, baseUnit, baseWeight, price },
        });
        created++;
      }
    }

    return sendResponse({
      success: true,
      status: 200,
      message: "Ingredient sync completed",
      data: { created, updated },
    });

  } catch (error) {
    return handlePrismaError(error, "XLSX sync failed");
  }
}
