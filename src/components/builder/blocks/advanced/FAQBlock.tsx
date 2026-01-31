import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GlassCard from '@/components/builder/effects/GlassCard';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQBlockProps extends BaseBlockProps {
  title?: string;
  subtitle?: string;
  layout?: 'list' | 'accordion';
  allowMultiple?: boolean;
  expandFirst?: boolean;
  items?: FAQItem[];
  backgroundColor?: string;
  questionColor?: string;
  answerColor?: string;
  accentColor?: string;
}

export const FAQBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: FAQBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  const questionColor = props.questionColor || 'hsl(var(--foreground))';
  const answerColor = props.answerColor || 'hsl(var(--foreground))';
  const accentColor = props.accentColor || 'hsl(var(--primary))';
  
  const defaultValue = props.expandFirst && props.items && props.items.length > 0 
    ? [props.items[0].id] 
    : [];

  return (
    <section
      className="py-20 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: backgroundColor,
      }}
    >
      {/* Background decoration */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          background: 'radial-gradient(ellipse at top left, hsl(262 83% 58% / 0.3), transparent 50%)',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header with icon */}
        <div className="text-center mb-12 animate-fade-up">
          <div 
            className="inline-flex p-4 rounded-full mb-6"
            style={{
              background: `linear-gradient(135deg, ${accentColor}1A, hsl(262 83% 58% / 0.1))`,
            }}
          >
            <HelpCircle 
              className="w-8 h-8"
              style={{ color: accentColor }}
            />
          </div>
          
          {props.title && (
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: questionColor }}
            >
              {props.title}
            </h2>
          )}
          
          {props.subtitle && (
            <p 
              className="text-lg opacity-80"
              style={{ color: answerColor }}
            >
              {props.subtitle}
            </p>
          )}
        </div>
        
        {props.layout === 'list' ? (
          <div className="space-y-6">
            {props.items?.map((item, index) => (
              <GlassCard
                key={item.id}
                className="p-6 animate-fade-up"
                intensity="light"
                glow
                glowColor={`${accentColor}0D`} // /0.05
                style={{ animationDelay: `${index * 100 + 200}ms` }}
              >
                <h3 
                  className="text-lg font-semibold mb-2"
                  style={{ color: questionColor }}
                >
                  {item.question}
                </h3>
                <p 
                  className="opacity-80"
                  style={{ color: answerColor }}
                >
                  {item.answer}
                </p>
              </GlassCard>
            ))}
          </div>
        ) : (
          <Accordion 
            type={props.allowMultiple ? "multiple" : "single"}
            defaultValue={props.allowMultiple ? defaultValue : defaultValue[0]}
            collapsible={!props.allowMultiple || undefined}
            className="space-y-3"
          >
            {props.items?.map((item, index) => (
              <GlassCard
                key={item.id}
                className="overflow-hidden animate-fade-up"
                intensity="light"
                style={{ animationDelay: `${index * 100 + 200}ms` }}
              >
                <AccordionItem 
                  value={item.id}
                  className="border-0"
                >
                  <AccordionTrigger
                    className="text-left text-base md:text-lg font-medium hover:no-underline px-6 py-5 transition-all duration-300 data-[state=open]:bg-gradient-to-r data-[state=open]:from-transparent data-[state=open]:to-violet-500/5"
                    style={{ color: questionColor }}
                  >
                    <span className="flex items-center gap-3">
                      <span 
                        className="w-2 h-2 rounded-full shrink-0 transition-all duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${accentColor}, hsl(262 83% 58%))`,
                        }}
                      />
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 pt-0">
                    <div 
                      className="pl-5 border-l-2 ml-1"
                      style={{ 
                        borderColor: `${accentColor}4D`, // /0.3
                        color: answerColor,
                      }}
                    >
                      <p className="opacity-80">{item.answer}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </GlassCard>
            ))}
          </Accordion>
        )}
      </div>
    </section>
  );
};
