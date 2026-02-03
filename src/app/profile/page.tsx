import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import ProfileHeader from "@/components/profile/ProfileHeader";
import Header from "@/components/layout/Header";
import { prisma } from "@/lib/prisma";
import { ProfileTradeStats } from "@/components/ProfileTradeStats";
import MobilePageHeader from "@/components/layout/MobilePageHeader";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  // Fetch user stats including trade counters
  const userStats = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      reputationPoints: true,
      completedPurchases: true,
      completedSales: true,
      averageRating: true,
      totalRatings: true,
      _count: {
        select: {
          problems: true,
          comments: true,
        }
      }
    }
  });

  const mockStats = {
    reputation: userStats?.reputationPoints || 0,
    posts: userStats?._count.problems || 0,
    solutions: userStats?._count.comments || 0,
  };

  return (
    <>
      <MobilePageHeader title="Profile" />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <main className="pb-12">
        <ProfileHeader 
          user={session.user} 
          stats={mockStats} 
          isOwnProfile={true} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          {/* Trade Statistics */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Marketplace Activity
            </h2>
            <ProfileTradeStats
              completedPurchases={userStats?.completedPurchases || 0}
              completedSales={userStats?.completedSales || 0}
              averageRating={userStats?.averageRating || 0}
              totalRatings={userStats?.totalRatings || 0}
            />
          </div>

          {/* Profile Tabs */}
          <ProfileTabs />
        </div>
      </main>
    </div>
    </>
  );
}

// Simple Client Component for Tabs (Internal for now, can extract later)
function ProfileTabs() {
  // We need to make this part client-side interactive. 
  // Since the parent is Server Component, we should extract this into a separate client component or make the parent client? 
  // Better pattern: Keep Page Server, but pass data to Client Tabs Component.
  return <ProfileTabsClient />
}

import ProfileTabsClient from "@/components/profile/ProfileTabsClient";
