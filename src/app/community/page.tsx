import Link from 'next/link';
import ProblemCard from '@/components/problems/ProblemCard';
import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import { getCachedCategories, getCachedPopularTags } from '@/lib/cache';
import { Users, Plus, Flame, Clock, TrendingUp, MessageSquare, Zap, Search } from 'lucide-react';
import { Suspense } from 'react';
import { getInitials } from '@/lib/utils';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

// --- Fetch Top Contributors ---
async function getTopContributors() {
  const contributors = await prisma.user.findMany({
    where: {
      comments: { some: {} } // Users who have commented
    },
    select: {
      id: true,
      name: true,
      image: true,
      reputationPoints: true,
      expertVerified: true,
      _count: {
        select: {
          comments: true
        }
      }
    },
    orderBy: { reputationPoints: 'desc' },
    take: 5
  });
  return contributors;
}

// --- Feed Skeleton ---
function FeedSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl animate-pulse">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-700" />
            <div>
              <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-700 rounded mb-2" />
              <div className="h-3 w-16 bg-zinc-100 dark:bg-zinc-800 rounded" />
            </div>
          </div>
          <div className="h-5 w-3/4 bg-zinc-200 dark:bg-zinc-700 rounded mb-3" />
          <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded mb-2" />
          <div className="h-4 w-2/3 bg-zinc-100 dark:bg-zinc-800 rounded" />
        </div>
      ))}
    </div>
  );
}

// --- Community Feed Component ---
async function CommunityFeed({ sort, searchParams }: { sort?: string; searchParams: { sort?: string; limit?: string } }) {
  const take = parseInt(searchParams.limit || '15', 10);
  let orderBy: Prisma.ProblemOrderByWithRelationInput = { createdAt: 'desc' };
  const where: Prisma.ProblemWhereInput = {};

  switch (sort) {
    case 'popular':
      orderBy = { votes: { _count: 'desc' } };
      break;
    case 'trending': {
      orderBy = { viewCount: 'desc' };
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      where.createdAt = { gte: oneWeekAgo }; // Last 7 days
      break;
    }
    case 'latest':
    default:
      orderBy = { createdAt: 'desc' };
  }

  const problems = await prisma.problem.findMany({
    where,
    take,
    orderBy,
    include: {
      author: { select: { id: true, name: true, image: true } },
      category: true,
      tags: { include: { tag: true } },
      images: { take: 1, orderBy: { order: 'asc' } },
      _count: { select: { comments: true, votes: true } },
    },
  });

  const transformedProblems = problems.map((p) => ({
    id: p.id,
    title: p.title,
    excerpt: p.content.substring(0, 200) + '...',
    author: { name: p.author.name || 'Anonymous', avatar: p.author.image },
    category: p.category?.name || 'General',
    categoryIcon: p.category?.icon,
    tags: p.tags.map((t) => t.tag.name),
    status: p.status as 'OPEN' | 'ANSWERED' | 'SOLVED' | 'CLOSED',
    votes: p._count.votes,
    comments: p._count.comments,
    views: p.viewCount,
    createdAt: p.createdAt,
    image: p.images[0]?.url,
  }));

  if (transformedProblems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
        <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
          <MessageSquare className="w-8 h-8 text-zinc-400" />
        </div>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">No posts yet</h3>
        <p className="text-zinc-500 mb-6 max-w-sm">Be the first to start a discussion in the community!</p>
        <Link 
          href="/problems/new" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
        >
          <Plus size={18} />
          Ask a Question
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {transformedProblems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
      {transformedProblems.length === take && (
        <div className="flex justify-center mt-6">
          <Link 
            href={`?${new URLSearchParams({ ...searchParams, limit: (take + 15).toString() } as Record<string, string>).toString()}`}
            className="px-6 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl font-bold transition-all"
            scroll={false}
          >
            Load More
          </Link>
        </div>
      )}
    </div>
  );
}

// --- Main Page Component ---
interface CommunityPageProps {
  searchParams: Promise<{ sort?: string; limit?: string }>;
}

export default async function CommunityPage({ searchParams }: CommunityPageProps) {
  const params = await searchParams;
  const currentSort = params.sort || 'latest';

  const [categories, tags, totalCount, contributors] = await Promise.all([
    getCachedCategories(),
    getCachedPopularTags(),
    prisma.problem.count(),
    getTopContributors(),
  ]);

  const sortOptions = [
    { value: 'latest', label: 'Latest', icon: Clock },
    { value: 'popular', label: 'Popular', icon: Flame },
    { value: 'trending', label: 'Trending', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Mobile Back Header */}
      <MobilePageHeader title="Community" />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white mb-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white">
                  <Users size={20} />
                </div>
                Community
              </h1>
              <p className="text-zinc-500">
                {totalCount.toLocaleString()} discussions • Share knowledge, solve problems together
              </p>
            </div>
            <Link 
              href="/problems/new" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/25"
            >
              <Plus size={18} />
              Ask Question
            </Link>
          </div>

          {/* Sort Tabs */}
          <div className="flex items-center gap-2 p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-fit">
            {sortOptions.map((option) => {
              const Icon = option.icon;
              const isActive = currentSort === option.value;
              return (
                <Link
                  key={option.value}
                  href={`/community?sort=${option.value}`}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Icon size={16} />
                  {option.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Main Feed */}
          <div>
            <Suspense fallback={<FeedSkeleton />}>
              <CommunityFeed sort={currentSort} searchParams={params} />
            </Suspense>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 hidden lg:block">
            {/* Search */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
              <Link 
                href="/problems"
                className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
              >
                <Search size={18} />
                <span className="text-sm">Search discussions...</span>
              </Link>
            </div>

            {/* Top Contributors */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Zap size={14} className="text-amber-500" />
                Top Contributors
              </h3>
              <div className="space-y-3">
                {contributors.length > 0 ? contributors.map((user, index) => (
                  <Link 
                    key={user.id} 
                    href={`/profile/${user.id}`}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors group"
                  >
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold overflow-hidden">
                        {user.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={user.image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          getInitials(user.name || 'User')
                        )}
                      </div>
                      {index < 3 && (
                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          index === 0 ? 'bg-amber-400 text-amber-900' :
                          index === 1 ? 'bg-zinc-300 text-zinc-700' :
                          'bg-orange-400 text-orange-900'
                        }`}>
                          {index + 1}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-zinc-900 dark:text-white truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {user.name || 'Anonymous'}
                      </div>
                      <div className="text-xs text-zinc-500">
                        {user.reputationPoints} pts • {user._count.comments} answers
                      </div>
                    </div>
                    {user.expertVerified && (
                      <div className="px-2 py-1 rounded-md bg-amber-500/10 text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                        Pro
                      </div>
                    )}
                  </Link>
                )) : (
                  <p className="text-sm text-zinc-400 text-center py-4">No contributors yet</p>
                )}
              </div>
            </div>

            {/* Popular Categories */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 8).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/problems?category=${cat.id}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 transition-colors"
                  >
                    {cat.icon && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cat.icon} alt="" className="w-3.5 h-3.5 object-contain" />
                    )}
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Trending Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 10).map((tag) => (
                  <Link
                    key={tag.name}
                    href={`/problems?q=${tag.name}`}
                    className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-lg text-xs font-medium text-cyan-600 dark:text-cyan-400 transition-colors"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick CTA */}
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white text-center">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare size={24} />
              </div>
              <h3 className="font-bold mb-2">Have a question?</h3>
              <p className="text-sm text-white/80 mb-4">Get help from {totalCount.toLocaleString()}+ discussions</p>
              <Link 
                href="/problems/new"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-violet-600 rounded-xl font-bold text-sm hover:bg-zinc-100 transition-colors"
              >
                <Plus size={16} />
                Ask Now
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
