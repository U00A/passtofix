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
async function ProblemsFeed({ searchParams }: { searchParams: { category?: string; q?: string; sort?: string } }) {
  const where: Prisma.ProblemWhereInput = {};
  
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
      take: 10,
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
    </div>
  );
}

// --- Main Page Component ---
interface ProblemsPageProps {
  searchParams: Promise<{ category?: string; q?: string; sort?: string }>;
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
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-mono uppercase tracking-tighter text-foreground mb-2">
            Community<span className="text-muted-foreground">_</span>Problems
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">Find solutions or ask the community for help.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link 
            href="/problems/new" 
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm rounded-lg transition-all hover:scale-105 active:scale-95 shadow-lg"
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
