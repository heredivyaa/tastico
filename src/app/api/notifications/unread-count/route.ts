

// src/app/api/notifications/unread-count/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/getUserFromToken";

export async function GET() {
  const user = await getUserFromToken();
  if (!user) return NextResponse.json({ count: 0 });

  const count = await prisma.notification.count({
    where: {
      userId: user.id,
      seen: false,
    },
  });

  return NextResponse.json({ data:{count:count} });
}
