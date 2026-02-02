import Link from 'next/link';
import { formatRelativeTime } from '@/lib/utils';
import { MessageSquare, Share2, ArrowBigUp, ArrowBigDown } from 'lucide-react';

interface ProblemCardProps {
  problem: {
    id: string;
    title: string;
    excerpt: string;
    author: {
      name: string;
      avatar: string | null;
    };
    category: string;
    categoryIcon?: string | null;
    tags: string[];
    status: 'OPEN' | 'ANSWERED' | 'SOLVED' | 'CLOSED';
    votes: number;
    comments: number;
    views: number;
    createdAt: Date;
    image?: string | null;
  };
}

const statusConfig = {
  OPEN: { label: 'Open', className: 'text-muted-foreground border-border' },
  ANSWERED: { label: 'Answered', className: 'text-primary border-primary' },
  SOLVED: { label: 'Solved', className: 'text-green-600 bg-green-500/10 border-transparent' },
  CLOSED: { label: 'Closed', className: 'text-muted-foreground border-border decoration-line-through' },
};

export default function ProblemCard({ problem }: ProblemCardProps) {
  const status = statusConfig[problem.status];

  return (
    <div className="flex w-full bg-card border border-border rounded-xl overflow-hidden hover:border-ring transition-colors duration-200 break-inside-avoid mb-4 group relative shadow-sm hover:shadow-md">
       {/* Left: Vote Strip */}
       <div className="w-12 bg-muted/30 flex flex-col items-center py-4 gap-1 border-r border-border shrink-0 z-10">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
             <ArrowBigUp className="w-8 h-8" strokeWidth={1.5} />
          </button>
          <span className="text-sm font-bold text-foreground my-1">{problem.votes}</span>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
             <ArrowBigDown className="w-8 h-8" strokeWidth={1.5} />
          </button>
       </div>

       {/* Right: Content Container */}
       <Link href={`/problems/${problem.id}`} className="flex-1 flex flex-col p-4 gap-4">
          <div className="flex-1 flex flex-col">
            <div>
              {/* Header Meta */}
              <div className="flex items-center gap-2 text-[10px] sm:text-xs text-muted-foreground mb-3">
                 {problem.categoryIcon && (
                     // eslint-disable-next-line @next/next/no-img-element
                     <img src={problem.categoryIcon} alt="" className="w-4 h-4 object-contain grayscale opacity-70" />
                 )}
                 <span className="font-semibold hover:text-foreground hover:underline decoration-muted-foreground">r/{problem.category}</span>
                 <span>•</span>
                 <span>Posted by u/{problem.author.name}</span>
                 <span>•</span>
                 <span>{formatRelativeTime(problem.createdAt)}</span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">{problem.title}</h3>
              
              {/* Image in the middle (Reddit Style) */}
              {problem.image && (
                 <div className="mb-4 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden bg-muted border-y sm:border border-border relative aspect-video">
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                   <img 
                     src={problem.image} 
                     alt={problem.title} 
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                   />
                 </div>
              )}

              {/* Body/Excerpt */}
              <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed mb-4">
                {problem.excerpt}
              </p>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between mt-auto pt-2">
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2 px-2 py-1 -ml-2 rounded hover:bg-muted text-muted-foreground text-sm font-medium transition-colors">
                      <MessageSquare className="w-4 h-4" />
                      <span>{problem.comments} Comments</span>
                   </div>
                   
                   <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-muted text-muted-foreground text-sm font-medium transition-colors">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                   </div>

                   {problem.status !== 'OPEN' && (
                      <span className={`px-2 py-0.5 text-xs font-bold border rounded uppercase tracking-wider ${status.className}`}>
                          {status.label}
                      </span>
                   )}
                </div>

                {/* Tags */}
                <div className="hidden sm:flex items-center gap-2">
                    {problem.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-secondary border border-border text-secondary-foreground px-2 py-1 rounded-full">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
          </div>


       </Link>
    </div>
  );
}
