import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { getUserRole, canAccessRoute, UserRole } from '@/types/roles';

/**
 * Route protection helper for API routes and server components
 * Checks if user has permission to access a specific route
 */
export async function checkRouteAccess(
  req: NextRequest,
  requiredRoles?: UserRole[]
): Promise<{ allowed: boolean; redirect?: string; role: UserRole }> {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  
  const userRole = getUserRole(token);
  
  // If no specific roles required, allow access
  if (!requiredRoles || requiredRoles.length === 0) {
    return { allowed: true, role: userRole };
  }
  
  // Check if user's role is in the allowed list
  const allowed = requiredRoles.includes(userRole);
  
  if (!allowed) {
    // Determine appropriate redirect
    if (userRole === UserRole.GUEST) {
      return {
        allowed: false,
        redirect: `/login?redirect=${encodeURIComponent(req.nextUrl.pathname)}`,
        role: userRole,
      };
    }
    
    // User is logged in but doesn't have required role
    return {
      allowed: false,
      redirect: '/pricing', // Show upgrade page
      role: userRole,
    };
  }
  
  return { allowed: true, role: userRole };
}

/**
 * Higher-order function to protect API routes
 * 
 * @example
 * export const GET = withRoleProtection(
 *   [UserRole.PRO, UserRole.BUSINESS, UserRole.ADMIN],
 *   async (req, context) => {
 *     // Your protected route logic
 *     return NextResponse.json({ data: 'protected' });
 *   }
 * );
 */
export function withRoleProtection(
  allowedRoles: UserRole[],
  handler: (req: NextRequest, context: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: any) => {
    const access = await checkRouteAccess(req, allowedRoles);
    
    if (!access.allowed) {
      return NextResponse.json(
        { error: 'Unauthorized', message: 'You do not have permission to access this resource' },
        { status: 403 }
      );
    }
    
    return handler(req, context);
  };
}

/**
 * Check if user has reached FREE tier limits
 */
export async function checkUsageLimits(
  req: NextRequest
): Promise<{
  canCreateListing: boolean;
  canCreateProblem: boolean;
  listingsRemaining: number;
  problemsRemaining: number;
}> {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const userRole = getUserRole(token);
  
  // Pro, Business, and Admin have unlimited access
  if (userRole !== UserRole.FREE) {
    return {
      canCreateListing: true,
      canCreateProblem: true,
      listingsRemaining: -1, // -1 means unlimited
      problemsRemaining: -1,
    };
  }
  
  // For FREE users, check limits
  const user = token as any;
  const activeListings = user.activeListingsCount || 0;
  const problemsThisMonth = user.problemsThisMonth || 0;
  
  const MAX_LISTINGS = 3;
  const MAX_PROBLEMS = 5;
  
  return {
    canCreateListing: activeListings < MAX_LISTINGS,
    canCreateProblem: problemsThisMonth < MAX_PROBLEMS,
    listingsRemaining: MAX_LISTINGS - activeListings,
    problemsRemaining: MAX_PROBLEMS - problemsThisMonth,
  };
}
