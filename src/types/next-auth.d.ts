import NextAuth, { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      username?: string | null;
      role?: 'USER' | 'PRO' | 'BUSINESS' | 'MODERATOR' | 'ADMIN' | 'SUSPENDED';
      isExpert?: boolean;
      onboardingCompleted?: boolean;
      subscriptionTier?: string | null;
      isActive?: boolean;
    } & DefaultSession['user'];
  }

  interface User {
      role?: 'USER' | 'PRO' | 'BUSINESS' | 'MODERATOR' | 'ADMIN' | 'SUSPENDED';
      isExpert?: boolean;
      onboardingCompleted?: boolean;
      subscriptionTier?: string | null;
      isActive?: boolean;
  }
}

declare module 'next-auth/jwt' {
    interface JWT {
        role?: 'USER' | 'PRO' | 'BUSINESS' | 'MODERATOR' | 'ADMIN' | 'SUSPENDED';
        isExpert?: boolean;
        onboardingCompleted?: boolean;
        subscriptionTier?: string | null;
        isActive?: boolean;
    }
}
