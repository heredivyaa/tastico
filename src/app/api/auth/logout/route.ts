import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const res = NextResponse.json({
      message: "Logged out successfully",
      data:{},
    });

    // ❌ Clear authToken cookie
    res.cookies.set("authToken", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: new Date(0), // Expire instantly
    });

    return res;
  } catch (error) {
    console.error("Logout Error:", error);
    return handlePrismaError(error,'Logout Route');
  }
}
