"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { 
  Flame, 
  Clock, 
  Sparkles, 
  Users, 
  TrendingUp, 
  Bookmark, 
  Settings, 
  Hash,
  Zap,
  Star,
  Filter,
  Store,
  Crown,
  UserPlus,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import SubscriptionBadge from "@/components/ui/SubscriptionBadge";
import { followUser, unfollowUser } from "@/lib/actions/follow-actions";
import { toast } from "sonner";
import type { UserFeedStats, TrendingTag, SuggestedUser } from "@/lib/actions/feed-sidebar";
import type { FeedMode } from "@/lib/feed/enhanced-algorithm";

interface TrendingProblem {
  id: string;
  title: string;
  viewCount: number;
  _count: { votes: number; comments: number };
}

interface TopContributor {
  id: string;
  name: string;
  image: string | null;
  solutionCount: number;
}

interface FeedSidebarProps {
  userStats: UserFeedStats | null;
  trendingTags: TrendingTag[];
  suggestedUsers: SuggestedUser[];
  followStatuses?: Record<string, boolean>;
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
}

interface FeedRightSidebarProps {
  trendingProblems: TrendingProblem[];
  topContributors: TopContributor[];
}

// Custom event for cross-component communication
const FEED_MODE_EVENT = 'sgmha:feedModeChange';

export function dispatchFeedModeChange(mode: FeedMode) {
  window.dispatchEvent(new CustomEvent(FEED_MODE_EVENT, { detail: mode }));
}

export function useFeedModeListener(callback: (mode: FeedMode) => void) {
  useEffect(() => {
    const handler = (e: Event) => callback((e as CustomEvent).detail);
    window.addEventListener(FEED_MODE_EVENT, handler);
    return () => window.removeEventListener(FEED_MODE_EVENT, handler);
  }, [callback]);
}

export default function FeedSidebar({ 
  userStats,
  trendingTags,
  suggestedUsers,
  followStatuses = {},
}: FeedSidebarProps) {
  const { data: session } = useSession();
  const [filter, setFilter] = useState<FeedMode>('for-you');
  const [following, setFollowing] = useState<Record<string, boolean>>(followStatuses);
  const [loadingFollow, setLoadingFollow] = useState<string | null>(null);

  const handleFilterChange = (newFilter: FeedMode) => {
    setFilter(newFilter);
    dispatchFeedModeChange(newFilter);
  };

  const handleFollow = async (userId: string) => {
    setLoadingFollow(userId);
    try {
      if (following[userId]) {
        await unfollowUser(userId);
        setFollowing(prev => ({ ...prev, [userId]: false }));
        toast.success('Unfollowed');
      } else {
        await followUser(userId);
        setFollowing(prev => ({ ...prev, [userId]: true }));
        toast.success('Following!');
      }
    } catch (error) {
      toast.error('Failed to update follow status');
    } finally {
      setLoadingFollow(null);
    }
  };

  const feedFilters: { id: FeedMode; label: string; icon: React.ReactNode; color: string; description: string }[] = [
    { id: "for-you", label: "For You", icon: <Sparkles size={18} />, color: "text-violet-500", description: "Personalized" },
    { id: "trending", label: "Trending", icon: <Flame size={18} />, color: "text-orange-500", description: "Hot right now" },
    { id: "latest", label: "Latest", icon: <Clock size={18} />, color: "text-blue-500", description: "Most recent" },
    { id: "following", label: "Following", icon: <Users size={18} />, color: "text-emerald-500", description: "Your network" },
  ];

  return (
    <div className="space-y-8 p-6">
      {/* User Quick Stats */}
      {session?.user && userStats && (
        <div className="bg-gradient-to-br from-primary/5 to-violet-500/5 rounded-2xl p-4 border border-border/50">
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="h-10 w-10 ring-2 ring-primary/20">
              <AvatarImage src={session.user.image || undefined} />
              <AvatarFallback>{session.user.name?.[0] || "U"}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-semibold text-foreground text-sm truncate">{session.user.name}</p>
                <SubscriptionBadge tier={session.user.subscriptionTier} size="xs" />
              </div>
              <p className="text-xs text-muted-foreground">@{session.user.name?.toLowerCase().replace(/\s/g, "_")}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-background/50 rounded-lg p-2">
              <p className="text-lg font-bold text-foreground">{userStats.posts}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Posts</p>
            </div>
            <div className="bg-background/50 rounded-lg p-2">
              <p className="text-lg font-bold text-foreground">{userStats.helped}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Helped</p>
            </div>
            <div className="bg-background/50 rounded-lg p-2">
              <p className="text-lg font-bold text-foreground">{userStats.karma}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Karma</p>
            </div>
          </div>
        </div>
      )}

      {/* Feed Mode Selector */}
      <div>
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
          <Filter size={12} /> Feed Mode
        </h3>
        <div className="space-y-1">
          {feedFilters.map((item) => (
            <button
              key={item.id}
              onClick={() => handleFilterChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                filter === item.id
                  ? "bg-primary/10 text-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <span className={cn("transition-colors", filter === item.id && item.color)}>
                {item.icon}
              </span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.id === "trending" && (
                <span className="bg-orange-500/10 text-orange-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  HOT
                </span>
              )}
              {filter === item.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Trending Tags */}
      {trendingTags.length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
            <TrendingUp size={12} /> Trending Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {trendingTags.map((tag) => (
              <Link
                key={tag.name}
                href={`/feed?tag=${tag.name}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-medium rounded-full border border-border/50 hover:border-border transition-all"
              >
                <Hash size={10} />
                {tag.name}
                <span className="text-[10px] text-muted-foreground/60">({tag.count})</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Suggested to Follow */}
      {suggestedUsers.length > 0 && (
        <div>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
            <Star size={12} /> Suggested Experts
          </h3>
          <div className="space-y-3">
            {suggestedUsers.slice(0, 3).map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <Link href={`/profile/${user.id}`} className="flex items-center gap-3 flex-1 min-w-0 group">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.image || undefined} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.solutionCount} solutions · {user.expertise}</p>
                  </div>
                </Link>
                <button
                  onClick={() => handleFollow(user.id)}
                  disabled={loadingFollow === user.id}
                  className={cn(
                    "shrink-0 p-1.5 rounded-lg transition-all",
                    following[user.id]
                      ? "text-primary bg-primary/10 hover:bg-primary/20"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  )}
                  title={following[user.id] ? 'Unfollow' : 'Follow'}
                >
                  {following[user.id] ? <UserCheck size={16} /> : <UserPlus size={16} />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="pt-4 border-t border-border/50 space-y-2">
        <Link
          href="/bookmarks"
          className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-all"
        >
          <Bookmark size={16} />
          Saved Posts
        </Link>
        <Link
          href="/settings/feed"
          className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-all"
        >
          <Settings size={16} />
          Feed Preferences
        </Link>
      </div>

      {/* Tier-Aware Upgrade Card */}
      {session?.user && (!session.user.subscriptionTier || session.user.subscriptionTier === 'FREE') && (
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-4 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={16} className="fill-current" />
              <span className="text-xs font-bold uppercase tracking-wider">Go Professional</span>
            </div>
            <p className="text-sm font-semibold mb-1">1,999 DA/month</p>
            <ul className="text-xs opacity-90 space-y-1 mb-3">
              <li className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-current" />Verified Pro Badge</li>
              <li className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-current" />Unlimited Listings</li>
              <li className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-current" />Zero Selling Fees</li>
            </ul>
            <Button size="sm" variant="secondary" className="w-full rounded-full font-bold text-xs" asChild>
              <Link href="/pricing">Upgrade Now</Link>
            </Button>
          </div>
        </div>
      )}

      {session?.user?.subscriptionTier === 'PRO' && (
        <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-4 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Store size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Open Your Store</span>
            </div>
            <p className="text-sm font-semibold mb-1">Launch your business</p>
            <ul className="text-xs opacity-90 space-y-1 mb-3">
              <li className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-current" />Custom Branded Storefront</li>
              <li className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-current" />Business Analytics Dashboard</li>
              <li className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-current" />Premium Business Badge</li>
            </ul>
            <Button size="sm" variant="secondary" className="w-full rounded-full font-bold text-xs" asChild>
              <Link href="/pricing">Go Business</Link>
            </Button>
          </div>
        </div>
      )}

      {session?.user?.subscriptionTier === 'EXPERT' && (
        <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 rounded-2xl p-4 border border-emerald-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Crown size={16} className="text-emerald-500 fill-current" />
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Business Plan Active</span>
          </div>
          <p className="text-xs text-muted-foreground">
            You have access to all premium features. Manage your subscription in settings.
          </p>
          <Button size="sm" variant="outline" className="w-full rounded-full font-bold text-xs mt-3 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10" asChild>
            <Link href="/subscription/manage">Manage Plan</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

// Right sidebar component for the feed page
export function FeedRightSidebar({ trendingProblems, topContributors }: FeedRightSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Trending Problems Card */}
      {trendingProblems.length > 0 && (
        <div className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-5 shadow-lg">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
            <Flame size={14} className="text-orange-500" /> Trending Problems
          </h3>
          <div className="space-y-3">
            {trendingProblems.map((problem, i) => (
              <Link 
                key={problem.id} 
                href={`/problems/${problem.id}`}
                className="block group"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 font-medium">
                      {problem.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {problem.viewCount} views · {problem._count.comments} comments
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Top Contributors */}
      {topContributors.length > 0 && (
        <div className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-5 shadow-lg">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
            <Star size={14} className="text-yellow-500" /> Top Contributors
          </h3>
          <div className="space-y-3">
            {topContributors.map((contributor, i) => (
              <Link key={contributor.id} href={`/profile/${contributor.id}`} className="flex items-center gap-3 group">
                <div className="relative">
                  {contributor.image ? (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={contributor.image || undefined} />
                      <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center text-primary-foreground text-xs font-bold">
                      {contributor.name[0]}
                    </div>
                  )}
                  {i < 3 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-yellow-500 text-[10px] font-bold flex items-center justify-center text-black">
                      {i + 1}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">{contributor.name}</p>
                  <p className="text-xs text-muted-foreground">{contributor.solutionCount} solutions</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Community Stats */}
      <div className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-5 shadow-lg">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
          <Users size={14} className="text-emerald-500" /> Community
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 rounded-xl bg-muted/30">
            <p className="text-lg font-bold text-foreground">24/7</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Support</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-muted/30">
            <p className="text-lg font-bold text-foreground">DZ</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Nationwide</p>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="text-xs text-muted-foreground space-x-2 px-2">
        <Link href="/terms" className="hover:underline">Terms</Link>
        <span>·</span>
        <Link href="/privacy" className="hover:underline">Privacy</Link>
        <span>·</span>
        <Link href="/help" className="hover:underline">Help</Link>
        <p className="mt-2 text-muted-foreground/60">© 2026 SGMHA</p>
      </div>
    </div>
  );
}
