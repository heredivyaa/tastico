import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/app/utils/helpers/tokenHelper";

// Public Routes
const publicRoutes = [
  "/",
  "/auth/login",
  "/auth/register",
  "/auth/verify-email",
  "/auth/otp",
  "/auth/resend-otp",
  "/auth/logout",
  "/services",
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    publicRoutes.includes(pathname) ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/menus") ||
    pathname.startsWith("/partners") ||
    pathname.startsWith("/city")
  ) {
    return NextResponse.next();
  }

  const token = req.cookies.get("authToken")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  try {
    const payload = (await verifyToken(token)) as any;

    const role = payload.role;

    if (pathname.startsWith("/user") && role !== "CUSTOMER") {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    if (pathname.startsWith("/partner") && role !== "PARTNER") {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    if (pathname.startsWith("/admin") && role !== "ADMIN" && role !== "SUPER_ADMIN") {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.log("Middleware JWT Error:", err);
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }
}

export const config = {
  matcher: ["/user/:path*", "/partner/:path*", "/admin/:path*"],
};
