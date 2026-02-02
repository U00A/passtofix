import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const isOnboardingCompleted = req.auth?.user?.onboardingCompleted;

  const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");
  const isAuthRoute = ["/login", "/register"].includes(nextUrl.pathname);
  const isOnboardingRoute = nextUrl.pathname.startsWith("/onboarding");
  const isPublicRoute = ["/", "/pricing", "/marketplace", "/experts", "/problems"].some(route => nextUrl.pathname.startsWith(route)) && !nextUrl.pathname.startsWith("/marketplace/new") && !nextUrl.pathname.startsWith("/problems/new");

  if (isApiAuthRoute) {
    return null;
  }

  if (isAuthRoute) {
    if (isLoggedIn) {
      // Temporarily disabled to fix redirect loop
      // if (!isOnboardingCompleted) {
      //    return NextResponse.redirect(new URL("/onboarding", nextUrl));
      // }
      return NextResponse.redirect(new URL("/feed", nextUrl));
    }
    return null;
  }

  if (!isLoggedIn && !isPublicRoute) {
    // Redirect to login if accessing a protected route
    // Note: Allow access to public pages like home, pricing, public marketplace view, etc.
    // For now, let's just protect explicit dashboard routes and leave others accessible?
    // Actually, following the request, we need to be strict.
    
    // Better logic: If not logged in and accessing a protected route, redirect to login.
    // Protected routes: /dashboard, /settings, /profile (edit), /chat, /marketplace/new, /feed
    
    const protectedRoutes = ["/dashboard", "/settings", "/chat", "/marketplace/new", "/problems/new", "/notifications", "/subscription", "/feed"];
    const isProtectedRoute = protectedRoutes.some(route => nextUrl.pathname.startsWith(route));
    
    if (isProtectedRoute) {
        let callbackUrl = nextUrl.pathname;
        if (nextUrl.search) {
          callbackUrl += nextUrl.search;
        }
        return NextResponse.redirect(new URL(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`, nextUrl));
    }
  }

  if (isLoggedIn) {
     // Temporarily disabled to fix redirect loop
     // if (!isOnboardingCompleted && !isOnboardingRoute) {
     //    // Enforce onboarding for incomplete profiles
     //    return NextResponse.redirect(new URL("/onboarding", nextUrl));
     // }
     
     if (isOnboardingCompleted && isOnboardingRoute) {
         // Prevent re-onboarding
         return NextResponse.redirect(new URL("/feed", nextUrl));
     }
     
     // Role-based route protection
     const userRole = req.auth?.user?.role as string || 'USER';
     
     // Define role-based route permissions
     const roleRoutes = {
       expert: {
         routes: ['/expert/dashboard', '/expert/setup', '/expert/services', '/expert/bookings'],
         allowedRoles: ['PRO', 'BUSINESS', 'ADMIN'],
       },
       business: {
         routes: ['/dashboard/business', '/builder'],
         allowedRoles: ['BUSINESS', 'ADMIN'],
       },
       admin: {
         routes: ['/admin'],
         allowedRoles: ['ADMIN', 'MODERATOR'],
       },
     };
     
     // Check if current path requires specific role
     for (const { routes, allowedRoles } of Object.values(roleRoutes)) {
       const isRestrictedRoute = routes.some(route => nextUrl.pathname.startsWith(route));
       
       if (isRestrictedRoute) {
         // Map database roles to check permissions
         const roleMap: Record<string, string> = {
           'USER': 'USER',
           'PRO': 'PRO',
           'BUSINESS': 'BUSINESS',
           'ADMIN': 'ADMIN',
           'MODERATOR': 'ADMIN',
         };
         
         const mappedRole = roleMap[userRole] || 'USER';
         
         if (!allowedRoles.includes(mappedRole)) {
           // Redirect to pricing page with upgrade prompt
           const upgradeUrl = new URL('/pricing', nextUrl);
           upgradeUrl.searchParams.set('upgrade', 'true');
           upgradeUrl.searchParams.set('from', nextUrl.pathname);
           return NextResponse.redirect(upgradeUrl);
         }
       }
     }
  }

  return null;
});

// Optionally, don't invoke Middleware on some paths
export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
