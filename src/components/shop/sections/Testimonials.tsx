"use client";

import React from 'react';
import { TestimonialsProps } from '@/types/storefront';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getInitials } from '@/lib/utils';

const Testimonials = ({
  title,
  subtitle,
  testimonials = [],
  _layout = 'grid',
  backgroundColor,
  cardBackgroundColor,
  quoteIconColor = 'primary',
  showQuoteIcons = true,
  showAvatars = true,
  columns = 3,
  cardStyle = 'bordered',
}: TestimonialsProps) => {

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const currentCols = gridCols[columns as 2|3|4] || gridCols[3];

  const sectionStyle: React.CSSProperties = {
     backgroundColor: backgroundColor 
       ? (backgroundColor.includes(' ') ? `hsl(${backgroundColor})` : backgroundColor) 
       : undefined,
  };

  return (
    <section className="py-20 px-4 md:px-6" style={sectionStyle}>
       <div className="container mx-auto space-y-12">
          
          <div className="text-center space-y-4">
             {title && <h2 className="text-3xl font-bold tracking-tight">{title}</h2>}
             {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{subtitle}</p>}
          </div>

          <div className={cn("grid gap-8", currentCols)}>
             {testimonials.map((item) => (
                <Card 
                  key={item.id}
                  className={cn(
                    "flex flex-col h-full",
                    cardStyle === 'minimal' && "border-0 shadow-none bg-transparent",
                    cardStyle === 'bordered' && "border bg-card",
                    cardStyle === 'shadow' && "border-0 shadow-lg bg-card",
                    cardBackgroundColor && `bg-[hsl(${cardBackgroundColor})]`
                  )}
                >
                   <CardContent className="flex flex-col flex-1 p-6 gap-6">
                      {showQuoteIcons && (
                         <Quote className={cn("w-8 h-8 opacity-20", `text-${quoteIconColor}`)} />
                      )}
                      
                      <blockquote className="flex-1 text-lg font-medium leading-relaxed italic text-muted-foreground">
                         "{item.quote}"
                      </blockquote>

                      <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                         {showAvatars && (
                            <Avatar>
                               <AvatarImage src={item.avatar} alt={item.author} />
                               <AvatarFallback>{getInitials(item.author)}</AvatarFallback>
                            </Avatar>
                         )}
                         <div>
                            <p className="font-semibold text-foreground">{item.author}</p>
                            <p className="text-sm text-muted-foreground">{item.role}</p>
                         </div>
                      </div>
                   </CardContent>
                </Card>
             ))}
          </div>
       </div>
    </section>
  );
};

export default Testimonials;
