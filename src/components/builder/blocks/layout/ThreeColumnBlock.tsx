"use client";

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ThreeColumnBlockProps {
  gap?: 'none' | 'small' | 'medium' | 'large';
  padding?: 'none' | 'small' | 'standard' | 'large';
  columns: Array<{
    type: 'text' | 'image' | 'custom';
    content: string;
  }>;
}

const ThreeColumnBlock = ({ data }: { data: ThreeColumnBlockProps }) => {
  const gapClasses = {
    none: 'gap-0',
    small: 'gap-4',
    medium: 'gap-8',
    large: 'gap-12',
  };

  const paddingClasses = {
    none: 'py-0',
    small: 'py-8',
    standard: 'py-16',
    large: 'py-24',
  };

  return (
    <div className={cn(
      'w-full',
      paddingClasses[data.padding || 'standard']
    )}>
      <div className="container mx-auto px-4">
        <div className={cn(
          'grid grid-cols-1 md:grid-cols-3',
          gapClasses[data.gap || 'medium']
        )}>
          {data.columns.map((column, index) => (
            <div key={index} className="flex flex-col">
              {column.type === 'text' && (
                <div 
                  className="prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: column.content }}
                />
              )}
              {column.type === 'image' && (
                <div className="relative w-full aspect-square">
                  <Image 
                    src={column.content} 
                    alt={`Column ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThreeColumnBlock;
