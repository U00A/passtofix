"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface TabItem {
  label: string;
  content: string;
}

interface TabsBlockProps {
  tabs: TabItem[];
  style?: 'underline' | 'pills' | 'boxed';
  alignment?: 'left' | 'center' | 'right' | 'stretch';
}

const TabsBlock = ({ data }: { data: TabsBlockProps }) => {
  const [activeTab, setActiveTab] = useState(0);

  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    stretch: 'justify-stretch',
  };

  const getTabClasses = (isActive: boolean) => {
    const baseClasses = "px-6 py-3 font-medium transition-all cursor-pointer";
    
    switch (data.style) {
      case 'pills':
        return cn(
          baseClasses,
          'rounded-full',
          isActive 
            ? 'bg-primary text-primary-foreground' 
            : 'hover:bg-muted'
        );
      case 'boxed':
        return cn(
          baseClasses,
          'border-b-2',
          isActive 
            ? 'bg-muted border-primary' 
            : 'border-transparent hover:bg-muted/50'
        );
      default: // underline
        return cn(
          baseClasses,
          'border-b-2',
          isActive 
            ? 'border-primary text-primary' 
            : 'border-transparent hover:border-muted-foreground/30'
        );
    }
  };

  return (
    <div className="w-full py-12">
      <div className="container mx-auto px-4">
        {/* Tab Headers */}
        <div className={cn(
          "flex gap-2 mb-8 border-b",
          alignmentClasses[data.alignment || 'left'],
          data.alignment === 'stretch' && 'grid',
          data.alignment === 'stretch' && `grid-cols-${data.tabs.length}`
        )}>
          {data.tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={cn(
                getTabClasses(activeTab === index),
                data.alignment === 'stretch' && 'flex-1'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {data.tabs.map((tab, index) => (
            <div
              key={index}
              className={cn(
                "prose prose-sm dark:prose-invert max-w-none",
                activeTab === index ? 'block' : 'hidden'
              )}
              dangerouslySetInnerHTML={{ __html: tab.content }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabsBlock;
