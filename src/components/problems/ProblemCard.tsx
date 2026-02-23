import Link from 'next/link';
import { formatRelativeTime, cn } from '@/lib/utils';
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
    <div className="w-full bg-white/50 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/40 dark:border-zinc-800/60 rounded-2xl overflow-hidden hover:border-amber-500/30 dark:hover:border-amber-400/30 transition-all duration-300 mb-4 group relative shadow-lg shadow-zinc-200/50 dark:shadow-black/50 hover:shadow-amber-500/10 hover:-translate-y-1">
       <Link href={`/problems/${problem.id}`} className="flex flex-col p-5">
          {/* Header Meta */}
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
             <div className="flex items-center gap-1.5">
                {problem.categoryIcon ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={problem.categoryIcon} alt="" className="w-5 h-5 rounded-full object-cover" />
                ) : (
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">r/</div>
                )}
                <span className="font-bold text-foreground/90 hover:underline decoration-muted-foreground">r/{problem.category}</span>
             </div>
             <span>•</span>
             <span>u/{problem.author.name}</span>
             <span>•</span>
             <span>{formatRelativeTime(problem.createdAt)}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug">{problem.title}</h3>
          
          {/* Image in the middle (Full Focus) */}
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
          <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2 leading-relaxed mb-5">
            {problem.excerpt}
          </p>

          {/* Action Bar (Integrated) */}
          <div className="flex items-center gap-2 pt-2 border-t border-border/50 mt-1">
              {/* Vote Bar */}
              <div className="flex items-center bg-muted/50 rounded-full p-0.5 border border-border">
                 <button className="p-1 px-2 hover:text-orange-500 transition-colors">
                    <ArrowBigUp className="w-5 h-5" strokeWidth={2} />
                 </button>
                 <span className="text-xs font-black min-w-[20px] text-center">{problem.votes}</span>
                 <button className="p-1 px-2 hover:text-blue-500 transition-colors">
                    <ArrowBigDown className="w-5 h-5" strokeWidth={2} />
                 </button>
              </div>

              {/* Comments */}
              <div className="flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1.5 border border-border hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-bold transition-colors">
                 <MessageSquare className="w-4 h-4" />
                 <span>{problem.comments}</span>
              </div>
              
              {/* Share */}
              <div className="flex items-center gap-2 bg-muted/50 rounded-full px-3 py-1.5 border border-border hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-bold transition-colors">
                 <Share2 className="w-4 h-4" />
              </div>

              {/* Status Badge */}
              {problem.status !== 'OPEN' && (
                 <span className={cn("ml-auto px-2 py-0.5 text-[10px] font-black border rounded-full uppercase tracking-tighter", status.className)}>
                     {status.label}
                 </span>
              )}
          </div>
       </Link>
    </div>
  );
}
