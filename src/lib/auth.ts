import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    newUser: "/register",
    error: "/login",
  },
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

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
          };
        } catch (error) {
          console.error("Auth error:", error);
          throw error;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      console.log("SignIn callback - User:", user?.email, "Provider:", account?.provider);
      
      // For OAuth providers, ensure user exists in database
      if (account?.provider !== "credentials" && user?.email) {
        try {
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email },
          });
          
          if (!existingUser) {
            // Create user if doesn't exist (for OAuth)
            await prisma.user.create({
              data: {
                email: user.email,
                name: user.name || user.email.split('@')[0],
                image: user.image,
                emailVerified: new Date(),
              },
            });
          }
        } catch (error) {
          console.error("Error in signIn callback:", error);
          return false;
        }
      }
      
      return true;
    },
    async jwt({ token, user, account, trigger, session }) {
      // Initial sign in
      if (user) {
        token.id = user.id;
        
        // Fetch full user data from database
        try {
          const dbUser = await prisma.user.findUnique({
            where: { id: user.id },
            select: {
              id: true,
              role: true,
              isExpert: true,
              onboardingCompleted: true,
              subscriptionTier: true,
            },
          });
          
          if (dbUser) {
            token.role = dbUser.role;
            token.isExpert = dbUser.isExpert;
            token.onboardingCompleted = dbUser.onboardingCompleted;
          }
        } catch (error) {
          console.error("Error fetching user data in JWT callback:", error);
        }
      }
      
      // Handle token updates
      if (trigger === "update") {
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
            },
          });
          
          if (dbUser) {
            token.role = dbUser.role;
            token.isExpert = dbUser.isExpert;
            token.onboardingCompleted = dbUser.onboardingCompleted;
            token.onboardingCompleted = dbUser.onboardingCompleted;
            token.subscriptionTier = dbUser.subscriptionTier;
            if (dbUser.name) token.name = dbUser.name;
            if (dbUser.image) token.picture = dbUser.image;
          }
        } catch (error) {
          console.error("Error updating token:", error);
        }
      }
      
      if (trigger === "update" && session) {
          // Allow client-side update() to pass data directly if needed, 
          // though DB fetch above is safer. 
          // But relying on DB fetch above is best. 
      }

      if (account) {
        console.log("JWT callback - Account provider:", account.provider);
      }
      
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role;
        (session.user as any).isExpert = token.isExpert;
        (session.user as any).onboardingCompleted = token.onboardingCompleted;
        (session.user as any).onboardingCompleted = token.onboardingCompleted;
        (session.user as any).subscriptionTier = token.subscriptionTier;
        if (token.picture) session.user.image = token.picture;
        if (token.name) session.user.name = token.name;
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
