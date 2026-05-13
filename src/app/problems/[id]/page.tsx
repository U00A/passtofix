import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import ProblemDetailClient from './ProblemDetailClient';

import { auth } from '@/lib/auth';
import { nudgeUserVector } from '@/lib/feed/dynamic-vector';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getProblem(id: string, userId?: string) {
  const problem = await prisma.problem.findUnique({
    where: { id },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          image: true,
          reputationPoints: true,
          createdAt: true,
        },
      },
      category: true,
      tags: { include: { tag: true } },
      comments: {
        include: {
          author: {
            select: {
              id: true,
              name: true,
              image: true,
              reputationPoints: true,
            },
          },
          votes: true,
        },
        orderBy: { createdAt: 'desc' },
      },
      votes: true,
      solution: true,
      images: { take: 1, orderBy: { order: 'asc' } },
    },
  });

  if (problem) {
    // Increment view count
    await prisma.problem.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    // Track view in FeedView system and nudge user vector
    if (userId) {
      // Create FeedView record
      prisma.feedView.create({
        data: {
          userId,
          problemId: id,
        }
      }).catch(err => console.error('[FEED_VIEW_TRACKING_FAILED]', err));

      // Nudge user vector slightly (lower weight for just viewing)
      nudgeUserVector(userId, id, 'problem', 0.01).catch(err => 
        console.error('[DYNAMIC_VECTOR_NUDGE_FAILED]', err)
      );
    }
  }

  return problem;
}

async function getRelatedProblems(categoryId: string | null, currentId: string) {
  if (!categoryId) return [];
  return prisma.problem.findMany({
    where: {
      categoryId,
      id: { not: currentId },
    },
    take: 3,
    orderBy: { viewCount: 'desc' },
    select: {
      id: true,
      title: true,
      _count: { select: { votes: true, comments: true } },
    },
  });
}

export default async function ProblemDetailPage({ params }: PageProps) {
  const { id } = await params;
  const session = await auth();
  const problem = await getProblem(id, session?.user?.id);

  if (!problem) {
    notFound();
  }

  const relatedProblems = await getRelatedProblems(problem.categoryId, problem.id);

  // Calculate vote score
  const voteScore = problem.votes.reduce((acc, vote) => {
    return acc + vote.value;
  }, 0);

  return (
    <>
      <MobilePageHeader fallbackHref="/problems" />
      <div className="max-w-[1400px] mx-auto p-4 lg:p-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="text-muted-foreground/50">/</span>
        <Link href="/problems" className="hover:text-primary transition-colors">Problems</Link>
        <span className="text-muted-foreground/50">/</span>
        {problem.category && (
          <>
            <Link href={`/problems?category=${problem.category.id}`} className="hover:text-primary transition-colors flex items-center gap-1">
              {problem.category.icon?.startsWith('/') && (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={problem.category.icon} 
                  alt="" 
                  className="w-3.5 h-3.5 object-contain"
                />
              )}
              {problem.category.name}
            </Link>
            <span className="text-muted-foreground/50">/</span>
          </>
        )}
        <span className="text-foreground font-medium">Post</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 lg:gap-8">
        {/* Main Content */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <ProblemDetailClient
            problem={{
              id: problem.id,
              title: problem.title,
              content: problem.content,
              tags: problem.tags.map(t => t.tag.name),
              status: problem.status,
              viewCount: problem.viewCount,
              createdAt: problem.createdAt.toISOString(),
              author: {
                id: problem.author.id,
                name: problem.author.name || 'Anonymous',
                image: problem.author.image,
                reputationPoints: problem.author.reputationPoints,
              },
              category: problem.category ? {
                name: problem.category.name,
                icon: problem.category.icon,
              } : undefined,
              image: problem.images[0]?.url,
            }}
            voteScore={voteScore}
            comments={problem.comments.map(c => ({
              id: c.id,
              content: c.content,
              author: {
                id: c.author.id,
                name: c.author.name || 'Anonymous',
                avatar: c.author.image,
                reputation: c.author.reputationPoints,
              },
              votes: c.votes.reduce((acc, v) => acc + v.value, 0),
              createdAt: c.createdAt.toISOString(),
              isSolution: problem.solutionId === c.id,
              parentId: c.parentId,
            }))}
          />
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-4">
          {/* Stats Card */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-4 pb-3 border-b border-border">Problem Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{voteScore}</div>
                <div className="text-xs text-muted-foreground">Votes</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{problem.comments.length}</div>
                <div className="text-xs text-muted-foreground">Answers</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{problem.viewCount}</div>
                <div className="text-xs text-muted-foreground">Views</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{problem.tags.length}</div>
                <div className="text-xs text-muted-foreground">Tags</div>
              </div>
            </div>
          </div>

          {/* Related Problems */}
          {relatedProblems.length > 0 && (
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-foreground mb-4 pb-3 border-b border-border">Related Problems</h3>
              <div className="flex flex-col gap-3">
                {relatedProblems.map((related) => (
                  <Link key={related.id} href={`/problems/${related.id}`} className="group block">
                    <div className="text-sm font-medium text-foreground line-clamp-2 md:line-clamp-2 group-hover:text-primary transition-colors mb-1">{related.title}</div>
                    <div className="flex gap-3 text-xs text-muted-foreground">
                      <span>{related._count.votes} votes</span>
                      <span>{related._count.comments} answers</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Create Post CTA */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-4 pb-3 border-b border-border">Have something to share?</h3>
            <p className="text-sm text-secondary-foreground mb-4">
              Can&apos;t find what you&apos;re looking for? Ask the community!
            </p>
            <Link href="/problems/new" className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors">
              Create Post
            </Link>
          </div>
        </aside>
      </div>
    </div>
    </>
  );
}
