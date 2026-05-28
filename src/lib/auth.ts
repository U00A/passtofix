import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { authConfig } from "@/lib/auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  debug: process.env.NODE_ENV === "development",
  trustHost: true,
  providers: [
  GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      allowDangerousEmailAccountLinking: true,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID ?? "",
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET ?? "",
      allowDangerousEmailAccountLinking: true,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        try {
          const user = await prisma.user.findUnique({
            where: {
              email: credentials.email as string,
            },
          });

          if (!user || !user.password) {
            throw new Error("User not found");
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password as string,
            user.password
          );

          if (!isPasswordValid) {
            throw new Error("Invalid password");
          }

          if (user.isActive === false) {
            throw new Error("ACCOUNT_SUSPENDED");
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            role: user.role,
            isExpert: user.isExpert,
            onboardingCompleted: user.onboardingCompleted,
            subscriptionTier: user.subscriptionTier,
            isActive: user.isActive,
          };
        } catch (error) {
          console.error("Auth error:", error);
          throw error;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // For Credentials, authorize() already checks isActive.
      // For OAuth (Google/Facebook), we need to check the DB.
      if (account?.provider !== "credentials") {
        const dbUser = await prisma.user.findUnique({
          where: { email: user.email as string },
          select: { isActive: true }
        });
        
        if (dbUser && dbUser.isActive === false) {
          return false; // Reject sign in
        }
      }
      return true;
    },

    async jwt({ token, user, account, trigger, session }) {
      // Initial sign in
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.isExpert = user.isExpert;
        token.onboardingCompleted = user.onboardingCompleted;
        token.subscriptionTier = user.subscriptionTier;
        token.isActive = user.isActive;
        // Strip base64 image on initial sign in as well
        if (user.image && typeof user.image === 'string' && user.image.startsWith('data:image')) {
          token.picture = "";
        }
      }
      
      // Handle token updates
      if (trigger === "update" || trigger === "signIn") {
        try {
          const dbUser = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: {
              role: true,
              isExpert: true,
              onboardingCompleted: true,
              subscriptionTier: true,
              name: true,
              image: true,
              isActive: true,
            },
          });
          
          if (dbUser) {
            token.role = dbUser.role;
            token.isExpert = dbUser.isExpert;
            token.onboardingCompleted = dbUser.onboardingCompleted;
            token.subscriptionTier = dbUser.subscriptionTier;
            token.isActive = dbUser.isActive;
            if (dbUser.name) token.name = dbUser.name;
            // Prevent storing massive base64 strings in the JWT cookie (causes 494 errors)
            if (dbUser.image && !dbUser.image.startsWith('data:image')) {
              token.picture = dbUser.image;
            } else if (dbUser.image && dbUser.image.startsWith('data:image')) {
              token.picture = ""; 
            }
          }
        } catch (error) {
          console.error("Error updating token:", error);
        }
      }
      
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.role = token.role;
        session.user.isExpert = token.isExpert;
        session.user.onboardingCompleted = token.onboardingCompleted;
        session.user.subscriptionTier = token.subscriptionTier;
        session.user.isActive = token.isActive as boolean;
        if (token.picture) session.user.image = token.picture;
        if (token.name) session.user.name = token.name;
      }

      // If user was suspended since last login, they should be blocked even if session exists
      if (session.user.isActive === false) {
        return {
            ...session,
            user: { ...session.user, role: "SUSPENDED" } // Signal to client/server components
        };
      }

      return session;
    },
  },
  events: {
    async createUser({ user }) {
      console.log("User created:", user.email);
    },
    async linkAccount({ user, account }) {
      console.log("Account linked:", user.email, "Provider:", account.provider);
    },
    async signIn({ user }) {
      console.log("User signed in:", user.email);
    },
  },
});
