"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

interface Collection {
  id: string;
  name: string;
  description?: string;
  image: string;
  productCount?: number;
}

interface CollectionBlockProps {
  title?: string;
  collections: Collection[];
  layout?: 'grid' | 'list' | 'featured';
  columns?: '2' | '3' | '4';
  showProductCount?: boolean;
}

const CollectionBlock = ({ data }: { data: CollectionBlockProps }) => {
  const columnClasses = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        {data.title && (
          <h2 className="text-3xl font-bold mb-8 text-center">{data.title}</h2>
        )}
        
        <div className={cn(
          'grid gap-6',
          data.layout === 'grid' && columnClasses[data.columns || '3'],
          data.layout === 'list' && 'grid-cols-1',
          data.layout === 'featured' && 'grid-cols-1 lg:grid-cols-2'
        )}>
          {data.collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.id}`}
              className="group relative overflow-hidden rounded-lg bg-card border hover:shadow-xl transition-all duration-300"
            >
              <div className={cn(
                "relative",
                data.layout === 'featured' ? 'aspect-[16/9]' : 'aspect-square'
              )}>
                <Image
                  src={collection.image || '/placeholder.jpg'}
                  alt={collection.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{collection.name}</h3>
                  {collection.description && (
                    <p className="text-sm text-white/90 mb-2 line-clamp-2">
                      {collection.description}
                    </p>
                  )}
                  {data.showProductCount && collection.productCount !== undefined && (
                    <p className="text-sm text-white/80">
                      {collection.productCount} {collection.productCount === 1 ? 'product' : 'products'}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionBlock;
