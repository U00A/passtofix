"use client";

import React from 'react';
import { ContentBlockProps } from '@/types/storefront';
import { cn } from '@/lib/utils';

const ContentBlock = ({
  title,
  content,
  maxWidth = 'medium',
  backgroundColor,
  textColor,
  textAlignment = 'left',
  padding = 'standard',
}: ContentBlockProps) => {

  const maxWidthClasses = {
    narrow: 'max-w-2xl',
    medium: 'max-w-4xl',
    full: 'max-w-full',
  };

  const paddingClasses = {
    compact: 'py-12',
    standard: 'py-20',
    spacious: 'py-32',
  };

  const sectionStyle: React.CSSProperties = {
    backgroundColor: backgroundColor 
      ? (backgroundColor.includes(' ') ? `hsl(${backgroundColor})` : backgroundColor) 
      : undefined,
    color: textColor,
    textAlign: textAlignment,
  };

  return (
    <section 
      className={cn("px-4 md:px-6 w-full", paddingClasses[padding])} 
      style={sectionStyle}
    >
      <div className={cn("mx-auto space-y-6", maxWidthClasses[maxWidth])}>
         {title && (
           <h2 className="text-3xl font-bold tracking-tight mb-6">{title}</h2>
         )}
         
         {/* 
           Safe Render for Rich Text content 
           In a real app, use a sanitizer like DOMPurify before setting dangerouslySetInnerHTML
         */}
         <div 
           className="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed"
           dangerouslySetInnerHTML={{ __html: content }} 
         />
      </div>
    </section>
  );
};

export default ContentBlock;
