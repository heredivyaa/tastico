import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/app/utils/helpers/tokenHelper";

// Public Routes within protected areas
const publicRoutes = [
  "/auth/login",
  "/auth/register",
  "/auth/verify-email",
  "/auth/otp",
  "/auth/resend-otp",
  "/auth/logout",
];

export async function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const { pathname } = url;
  const host = req.headers.get("host") || "";

  // -------------------------------------------------------------
  // 1. GLOBAL REDIRECTION (Force https://www.tastico.co.in)
  // -------------------------------------------------------------
  // Skip localhost (development)
  const isDev = 
    host.includes("localhost") || 
    host.includes("127.0.0.1") || 
    host.endsWith(".vercel.app");
  const targetHost = "www.tastico.co.in";

  if (!isDev && host !== targetHost) {
    const newUrl = new URL(url.toString());
    newUrl.hostname = targetHost;
    newUrl.protocol = "https:";
    newUrl.port = ""; // Clear port for production
    return NextResponse.redirect(newUrl);
  }

  // -------------------------------------------------------------
  // 2. SCOPING: Only run Auth checks on specific routes
  //    (Previously these were the only one matched)
  // -------------------------------------------------------------
  const isProtectedRoute =
    pathname.startsWith("/user") ||
    pathname.startsWith("/partner") ||
    pathname.startsWith("/admin");

  if (!isProtectedRoute) {
    // allow public pages like /, /about, /contact, /services, etc.
    return NextResponse.next();
  }

  // -------------------------------------------------------------
  // 3. AUTH LOGIC (For Protected Routes)
  // -------------------------------------------------------------

  // Allow public auth routes even if they start with /auth 
  // (Wait, /auth is NOT in isProtectedRoute list above. 
  //  The original matcher was ["/user/:path*", "/partner/:path*", "/admin/:path*"].
  //  So /auth/* was NOT protected by middleware before? 
  //  Checking file content... publicRoutes included /auth/login etc.
  //  But matcher didn't include /auth. So verifyToken wasn't running on /auth?
  //  Ah, maybe /auth is used mostly for APIs or pages not under /user?
  //  Actually, if matcher excludes /auth, then logic inside didn't matter for /auth.
  //  BUT lines 6-15 defined publicRoutes including /auth/login.
  //  This implies the old middleware MIGHT have been intended to run on /auth?
  //  Let's look at old matcher: ["/user/:path*", "/partner/:path*", "/admin/:path*"].
  //  It definitely DID NOT run on /auth/login!
  //  So the publicRoutes array having /auth/login was redundant/unused for the matcher.
  //  However, keeping logic safe:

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
  // Match ALL paths to ensure global redirect works, 
  // but exclude static assets and internal Next.js paths.
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
