"use client";
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import { Eye } from 'lucide-react';

interface MarketplaceCardProps {
  item: {
    id: string;
    title: string;
    price: number;
    condition: 'NEW' | 'LIKE_NEW' | 'GOOD' | 'FAIR' | 'FOR_PARTS';
    image: string;
    location: string;
    seller: string;
    viewCount?: number; // Real view count from database
  };
}

export default function MarketplaceCard({ item }: MarketplaceCardProps) {
  return (
    <Link href={`/marketplace/${item.id}`} className="group block h-full">
      <div className="bg-white/50 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/40 dark:border-zinc-800/60 rounded-2xl overflow-hidden hover:border-cyan-500/30 dark:hover:border-cyan-400/30 transition-all duration-300 h-full flex flex-col shadow-lg shadow-zinc-200/50 dark:shadow-black/50 hover:shadow-cyan-500/10 hover:-translate-y-1">
        {/* Image Container */}
        <div className="aspect-[4/3] relative overflow-hidden bg-muted border-b border-border">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img 
               src={item.image || '/images/placeholder.jpg'} 
               alt={item.title}
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
             />
             
             {/* Price Tag (Floating) */}
             <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md text-zinc-900 dark:text-zinc-100 border border-white/20 dark:border-zinc-800 px-3 py-1.5 text-sm font-black rounded-xl shadow-xl">
                {formatPrice(item.price)}
             </div>

             {/* Condition Badge */}
             <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-lg">
                {item.condition.replace('_', ' ')}
             </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-1">
              {item.title}
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4 line-clamp-1">
               {item.location}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
               {item.viewCount !== undefined && item.viewCount > 0 ? (
                 <span className="text-xs text-muted-foreground flex items-center gap-1">
                   <Eye size={12} />
                   {item.viewCount} {item.viewCount === 1 ? 'view' : 'views'}
                 </span>
               ) : (
                 <span className="text-xs text-muted-foreground">New listing</span>
               )}
               <span className="text-xs font-medium text-foreground">
                  {item.seller}
               </span>
            </div>
        </div>
      </div>
    </Link>
  );
}
