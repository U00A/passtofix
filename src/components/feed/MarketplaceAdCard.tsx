'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

interface MarketplaceAdCardProps {
  item: {
    id: string;
    title: string;
    price: number;
    images: string[];
    category: string;
    condition: string;
  };
}

export function MarketplaceAdCard({ item }: MarketplaceAdCardProps) {
  return (
    <Card className="overflow-hidden border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 group">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={item.images[0] || '/placeholder-device.jpg'}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2">
           <Badge className="bg-black/70 backdrop-blur-md text-white border-white/10 hover:bg-black/80">
             Sponsored
           </Badge>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="font-bold text-lg leading-tight line-clamp-1">{item.title}</h3>
                <p className="text-zinc-500 text-sm">{item.category} • {item.condition}</p>
            </div>
            <p className="font-bold text-primary">{item.price.toLocaleString()} DZD</p>
        </div>
        
        <Button asChild className="w-full mt-2 gap-2">
            <Link href={`/marketplace/${item.id}`}>
               <ShoppingBag className="w-4 h-4" /> View Deal
            </Link>
        </Button>
      </div>
    </Card>
  );
}
