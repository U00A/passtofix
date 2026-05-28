import Link from 'next/link';
import ProblemCard from '@/components/problems/ProblemCard';
import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import ProblemToolbar from '@/components/problems/ProblemToolbar';
import { getCachedCategories, getCachedPopularTags } from '@/lib/cache';
import { ProblemsSidebar, ProblemsLayoutWrapper } from '@/components/problems/ProblemsSidebar';
import { Plus } from 'lucide-react';
import { Suspense } from 'react';
import { ProblemsSkeleton } from '@/components/ui/Skeletons';

// --- async Feed Component ---
async function ProblemsFeed({ searchParams }: { searchParams: { category?: string; q?: string; sort?: string; limit?: string } }) {
  const where: Prisma.ProblemWhereInput = {};
  
  const take = parseInt(searchParams.limit || '10', 10);
  
  if (searchParams.category) where.categoryId = searchParams.category;
  if (searchParams.q) {
    where.OR = [
      { title: { contains: searchParams.q, mode: 'insensitive' } },
      { tags: { some: { tag: { name: { contains: searchParams.q, mode: 'insensitive' } } } } },
    ];
  }

  let orderBy: Prisma.ProblemOrderByWithRelationInput = { createdAt: 'desc' };
  switch (searchParams.sort) {
    case 'votes': orderBy = { votes: { _count: 'desc' } }; break;
    case 'views': orderBy = { viewCount: 'desc' }; break;
    case 'comments': orderBy = { comments: { _count: 'desc' } }; break;
    case 'unsolved': where.status = 'OPEN'; orderBy = { createdAt: 'desc' }; break;
    case 'newest': default: orderBy = { createdAt: 'desc' };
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
      <div className="flex flex-col items-center justify-center py-16 text-center bg-card border border-border rounded-xl shadow-sm">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">No problems found</h3>
        <p className="text-muted-foreground mb-6 max-w-sm">No problems match your current criteria.</p>
        <Link href="/problems/new" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all">
          <Plus size={18} />
          Ask Question
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {transformedProblems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
      {transformedProblems.length === take && (
        <div className="flex justify-center mt-6">
          <Link 
            href={`?${new URLSearchParams({ ...searchParams, limit: (take + 10).toString() } as Record<string, string>).toString()}`}
            className="px-6 py-3 bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground rounded-xl font-semibold transition-all"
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
interface ProblemsPageProps {
  searchParams: Promise<{ category?: string; q?: string; sort?: string; limit?: string }>;
}

export default async function ProblemsPage({ searchParams }: ProblemsPageProps) {
  const params = await searchParams;

  // Fast fetch for shell
  const [categories, tags, totalCount] = await Promise.all([
    getCachedCategories(),
    getCachedPopularTags(),
    prisma.problem.count(),
  ]);

  return (
    <ProblemsLayoutWrapper
      sidebar={
        <ProblemsSidebar 
          categories={categories}
          tags={tags}
          totalCount={totalCount}
          activeCategory={params.category}
        />
      }
    >
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/10 dark:bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />
        <div className="relative z-10">
           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground mb-2">
            Community<span className="text-amber-600 dark:text-amber-400">_Problems</span>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Find solutions, share your expertise, or ask the community for help with complex electronic repairs.
          </p>
        </div>
        <div className="flex gap-3 shrink-0 relative z-10">
          <Link 
            href="/problems/new" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5"
          >
            <Plus size={18} />
            <span>Ask Question</span>
          </Link>
        </div>
      </div>

      <ProblemToolbar />

      {/* Suspense Wrapper for the Feed */}
      <Suspense fallback={<ProblemsSkeleton />}>
        <ProblemsFeed searchParams={params} />
      </Suspense>
    </ProblemsLayoutWrapper>
  );
}
