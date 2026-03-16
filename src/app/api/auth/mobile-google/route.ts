import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signIn } from "@/lib/auth";

// This endpoint handles Google OAuth sign-in from the mobile app
// The mobile app will send the Google ID token, and we'll exchange it for a session

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { idToken, provider } = body;

    if (!idToken) {
      return NextResponse.json(
        { error: "Missing idToken" },
        { status: 400 }
      );
    }

    // For mobile Google Sign-In, we need to verify the token
    // In production, you would verify the Google ID token here using Google's API
    // For now, we'll use NextAuth's signIn with the Google provider and token
    
    // Note: This is a simplified implementation. In production:
    // 1. Verify the Google ID token server-side
    // 2. Extract user info from the token
    // 3. Create or update user in database
    // 4. Create a session and return the session token

    // Since NextAuth's Google provider handles this, we'll redirect to signIn
    // But for mobile, we need a different approach - we'll create a custom flow
    
    // Extract the ID token payload (in production, verify with Google first)
    // This is a mock - in production, use google-auth-library to verify
    try {
      // Decode the JWT (base64) to get user info
      // Note: In production, always verify the token with Google!
      const payload = JSON.parse(
        Buffer.from(idToken.split('.')[1], 'base64').toString()
      );
      
      const { email, name, picture } = payload;

      if (!email) {
        return NextResponse.json(
          { error: "Invalid token: no email found" },
          { status: 400 }
        );
      }

      // Check if user exists
      let user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        // Create new user
        const nameParts = (name || "").split(" ");
        const firstName = nameParts[0] || "";
        const lastName = nameParts.slice(1).join(" ") || "";
        
        user = await prisma.user.create({
          data: {
            email,
            name: name || "Google User",
            image: picture || null,
            // Generate a username from email
            username: email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "_"),
          },
        });
      }

      // Create a session token manually for the mobile app
      // In production, use proper JWT or session management
      const sessionToken = `mobile_${user.id}_${Date.now()}_${Math.random().toString(36).substring(2)}`;
      
      // Store session in database
      await prisma.session.create({
        data: {
          sessionToken,
          userId: user.id,
          expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        },
      });

      return NextResponse.json({
        success: true,
        sessionToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          username: user.username,
          onboardingCompleted: user.onboardingCompleted,
        },
      });
    } catch (tokenError) {
      console.error("Token parsing error:", tokenError);
      return NextResponse.json(
        { error: "Invalid token format" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Mobile Google sign-in error:", error);
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    );
  }
}

// Get current session for mobile
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "No session token provided" },
        { status: 401 }
      );
    }

    const sessionToken = authHeader.substring(7);

    const session = await prisma.session.findUnique({
      where: { sessionToken },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            image: true,
            username: true,
            onboardingCompleted: true,
            role: true,
            isExpert: true,
            subscriptionTier: true,
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        { error: "Invalid or expired session" },
        { status: 401 }
      );
    }

    // Check if session is expired
    if (session.expires < new Date()) {
      await prisma.session.delete({
        where: { id: session.id },
      });
      return NextResponse.json(
        { error: "Session expired" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      user: session.user,
    });
  } catch (error) {
    console.error("Session check error:", error);
    return NextResponse.json(
      { error: "Failed to get session" },
      { status: 500 }
    );
  }
}
