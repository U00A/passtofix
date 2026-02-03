import NextAuth, { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      username?: string | null;
      role?: 'USER' | 'PRO' | 'BUSINESS' | 'MODERATOR' | 'ADMIN';
      isExpert?: boolean;
      onboardingCompleted?: boolean;
      subscriptionTier?: string | null;
    } & DefaultSession['user'];
  }

  interface User {
      role?: 'USER' | 'PRO' | 'BUSINESS' | 'MODERATOR' | 'ADMIN';
      isExpert?: boolean;
      onboardingCompleted?: boolean;
      subscriptionTier?: string | null;
  }
}

declare module 'next-auth/jwt' {
    interface JWT {
        role?: 'USER' | 'PRO' | 'BUSINESS' | 'MODERATOR' | 'ADMIN';
        isExpert?: boolean;
        onboardingCompleted?: boolean;
        subscriptionTier?: string | null;
    }
}
