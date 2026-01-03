// src/app/api/notifications/mark-read/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function POST() {
  const user = await getUserFromToken();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await prisma.notification.updateMany({
    where: {
      userId: user.id,
      seen: false,
    },
    data: { seen: true },
  });

  return NextResponse.json({ success: true });
}

