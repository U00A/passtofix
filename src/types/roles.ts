// Role-based navigation system types

export enum UserRole {
  GUEST = 'GUEST',
  FREE = 'FREE',
  PRO = 'PRO',        // Pro users ARE experts
  BUSINESS = 'BUSINESS',
  ADMIN = 'ADMIN'
}

export interface FeatureAccess {
  unlimited_listings: boolean;
  unlimited_problems: boolean;
  expert_features: boolean;
  storefront_builder: boolean;
  analytics: boolean;
  team_management: boolean;
  installment_plans: boolean;
  advanced_search: boolean;
  bulk_operations: boolean;
  ad_free: boolean;
  priority_support: boolean;
}

export interface UsageLimits {
  maxListings: number;
  maxProblemsPerMonth: number;
  currentListings: number;
  currentProblems: number;
}

export const ROLE_FEATURES: Record<UserRole, FeatureAccess> = {
  [UserRole.GUEST]: {
    unlimited_listings: false,
    unlimited_problems: false,
    expert_features: false,
    storefront_builder: false,
    analytics: false,
    team_management: false,
    installment_plans: false,
    advanced_search: false,
    bulk_operations: false,
    ad_free: false,
    priority_support: false,
  },
  [UserRole.FREE]: {
    unlimited_listings: false, // 3 max
    unlimited_problems: false, // 5/month
    expert_features: false,
    storefront_builder: false,
    analytics: false,
    team_management: false,
    installment_plans: false,
    advanced_search: false,
    bulk_operations: false,
    ad_free: false,
    priority_support: false,
  },
  [UserRole.PRO]: {
    unlimited_listings: true,
    unlimited_problems: true,
    expert_features: true, // PRO includes expert features
    storefront_builder: false,
    analytics: true,
    team_management: false,
    installment_plans: true,
    advanced_search: true,
    bulk_operations: true,
    ad_free: true,
    priority_support: true,
  },
  [UserRole.BUSINESS]: {
    unlimited_listings: true,
    unlimited_problems: true,
    expert_features: true, // Can also offer expert services
    storefront_builder: true,
    analytics: true,
    team_management: true,
    installment_plans: true,
    advanced_search: true,
    bulk_operations: true,
    ad_free: true,
    priority_support: true,
  },
  [UserRole.ADMIN]: {
    unlimited_listings: true,
    unlimited_problems: true,
    expert_features: true,
    storefront_builder: true,
    analytics: true,
    team_management: true,
    installment_plans: true,
    advanced_search: true,
    bulk_operations: true,
    ad_free: true,
    priority_support: true,
  },
};

export const FREE_TIER_LIMITS = {
  MAX_LISTINGS: 3,
  MAX_PROBLEMS_PER_MONTH: 5,
};

export function hasFeatureAccess(
  role: UserRole,
  feature: keyof FeatureAccess
): boolean {
  return ROLE_FEATURES[role][feature];
}

export function getUserRole(user: any): UserRole {
  if (!user) return UserRole.GUEST;
  
  // Map Prisma roles to our UserRole enum
  const roleMap: Record<string, UserRole> = {
    'USER': UserRole.FREE,
    'PRO': UserRole.PRO,
    'BUSINESS': UserRole.BUSINESS,
    'ADMIN': UserRole.ADMIN,
    'MODERATOR': UserRole.ADMIN, // Treat moderators as admins for navigation
  };
  
  return roleMap[user.role as string] || UserRole.FREE;
}

export function canAccessRoute(role: UserRole, route: string): boolean {
  const routePermissions: Record<string, UserRole[]> = {
    '/dashboard/business': [UserRole.BUSINESS, UserRole.ADMIN],
    '/expert/dashboard': [UserRole.PRO, UserRole.BUSINESS, UserRole.ADMIN],
    '/expert/setup': [UserRole.PRO, UserRole.BUSINESS, UserRole.ADMIN],
    '/admin': [UserRole.ADMIN],
    '/marketplace/new': [UserRole.FREE, UserRole.PRO, UserRole.BUSINESS, UserRole.ADMIN],
    '/problems/new': [UserRole.FREE, UserRole.PRO, UserRole.BUSINESS, UserRole.ADMIN],
  };
  
  const allowedRoles = routePermissions[route];
  if (!allowedRoles) return true; // Public route
  
  return allowedRoles.includes(role);
}
