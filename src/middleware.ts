import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

// Public paths that don't require authentication
const publicPaths = [
  "/",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/onboarding",
  "/complete-profile",
  "/feed",
  "/marketplace",
  "/experts",
  "/problems",
  "/search",
  "/contact",
  "/pricing",
  "/payment/success",
  "/payment/failed",
  "/expert/application-submitted",
  "/expert/setup",
];

// Dynamic public paths with patterns
const publicPathPatterns = [
  /^\/expert\/[\w-]+$/, // /expert/[id]
  /^\/marketplace\/[\w-]+$/, // /marketplace/[id]
  /^\/problems\/[\w-]+$/, // /problems/[id]
  /^\/profile\/[\w-]+$/, // /profile/[username]
  /^\/shops\/[\w-]+$/, // /shops/[shopId]
];

function isPublicPath(pathname: string): boolean {
  // Check exact matches
  if (publicPaths.some(path => pathname === path || pathname.startsWith(path + "/"))) {
    return true;
  }
  
  // Check pattern matches
  for (const pattern of publicPathPatterns) {
    if (pattern.test(pathname)) {
      return true;
    }
  }
  
  return false;
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  // Skip API routes, static files, and other non-page requests
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/static/") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }
  
  // Check if the path is public
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }
  
  // Check authentication status
  const session = await auth();
  
  if (!session?.user) {
    // User is not authenticated, redirect to login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // User is authenticated, allow the request
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
