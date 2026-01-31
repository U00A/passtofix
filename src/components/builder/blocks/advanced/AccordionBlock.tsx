"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionBlockProps {
  items: AccordionItem[];
  style?: 'simple' | 'bordered' | 'separated';
  iconPosition?: 'left' | 'right';
  allowMultiple?: boolean;
}

const AccordionBlock = ({ data }: { data: AccordionBlockProps }) => {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    if (data.allowMultiple) {
      setOpenItems(prev =>
        prev.includes(index)
          ? prev.filter(i => i !== index)
          : [...prev, index]
      );
    } else {
      setOpenItems(prev =>
        prev.includes(index) ? [] : [index]
      );
    }
  };

  const styleClasses = {
    simple: 'border-b last:border-b-0',
    bordered: 'border rounded-lg mb-2',
    separated: 'border rounded-lg mb-4 shadow-sm',
  };

  return (
    <div className="w-full py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="space-y-0">
          {data.items.map((item, index) => {
            const isOpen = openItems.includes(index);
            
            return (
              <div
                key={index}
                className={cn(
                  styleClasses[data.style || 'simple'],
                  'overflow-hidden'
                )}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors",
                    data.iconPosition === 'left' && 'flex-row-reverse'
                  )}
                >
                  <span className="font-semibold text-lg flex-1">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 transition-transform flex-shrink-0",
                      isOpen && 'rotate-180',
                      data.iconPosition === 'left' ? 'mr-3' : 'ml-3'
                    )}
                  />
                </button>
                
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 pt-0 text-muted-foreground">
                      <div dangerouslySetInnerHTML={{ __html: item.content }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AccordionBlock;
