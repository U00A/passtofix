import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
    newUser: "/onboarding",
    error: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    // Providers are added in the full auth.ts to avoid importing non-edge compatible modules here
  ],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
        const isLoggedIn = !!auth?.user;
        const isOnboardingCompleted = auth?.user?.onboardingCompleted; // Note: Types might need extension
        
        // This callback is what NextAuth middleware uses by default
        // We can keep the logic from your current middleware here OR just return true
        // and let your existing middleware handle the redirects (which is what your current middleware does).
        // For now, returning true allows the middleware logic to run.
        return true;
    },
    // Keep strictly edge-compatible callbacks here if needed. 
    // Your current jwt/session callbacks use Prisma, so they CANNOT be here.
  },
} satisfies NextAuthConfig;
