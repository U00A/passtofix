import { useState } from 'react';
import { StorefrontTheme } from '@/types/storefront';
import { ContactFormBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Send, CheckCircle, MessageSquare } from 'lucide-react';
import GlassCard from '@/components/builder/effects/GlassCard';
import ShimmerButton from '@/components/builder/effects/ShimmerButton';

interface ContactFormBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const ContactFormBlock = ({ content, theme, isEditing }: ContactFormBlockComponentProps) => {
  const props = content as unknown as ContactFormBlockProps;
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const backgroundColor = props.backgroundColor || theme.colors.background;
  const buttonColor = props.buttonColor || theme.colors.primary;
  const buttonTextColor = props.buttonTextColor || theme.colors.secondary;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) return;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const renderField = (field: ContactFormBlockProps['fields'][0]) => {
    const isFocused = focusedField === field.id;
    const commonProps = {
      id: field.id,
      name: field.name,
      placeholder: field.placeholder,
      required: field.required,
      disabled: isEditing,
      onFocus: () => setFocusedField(field.id),
      onBlur: () => setFocusedField(null),
      className: cn(
        'transition-all duration-300 border-2',
        isFocused && 'ring-2 ring-offset-2'
      ),
      style: {
        borderColor: isFocused ? `hsl(${buttonColor})` : undefined,
        boxShadow: isFocused ? `0 0 20px hsl(${buttonColor} / 0.15)` : undefined,
      },
    };

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea 
            {...commonProps} 
            className={cn(commonProps.className, 'min-h-[140px] resize-none')}
          />
        );
      
      case 'select':
        return (
          <Select disabled={isEditing}>
            <SelectTrigger 
              className={cn(
                'transition-all duration-300 border-2',
                isFocused && 'ring-2 ring-offset-2'
              )}
              style={{
                borderColor: isFocused ? `hsl(${buttonColor})` : undefined,
              }}
            >
              <SelectValue placeholder={field.placeholder || 'Select an option'} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      
      case 'checkbox':
        return (
          <div className="flex items-center gap-3">
            <Checkbox 
              id={field.id} 
              disabled={isEditing}
              className="transition-all duration-300"
            />
            <Label htmlFor={field.id} className="text-sm cursor-pointer">
              {field.label}
            </Label>
          </div>
        );
      
      default:
        return (
          <Input 
            {...commonProps}
            type={field.type === 'email' ? 'email' : field.type === 'phone' ? 'tel' : 'text'}
            className={cn(commonProps.className, 'h-12')}
          />
        );
    }
  };

  return (
    <section
      className="py-20 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: `hsl(${backgroundColor})`,
        borderRadius: theme.radius,
      }}
    >
      {/* Background decoration */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          background: 'var(--gradient-mesh)',
        }}
      />

      <div className="max-w-xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-up">
          <div 
            className="inline-flex p-4 rounded-full mb-6"
            style={{
              background: `linear-gradient(135deg, hsl(${buttonColor} / 0.1), hsl(262 83% 58% / 0.1))`,
            }}
          >
            <MessageSquare 
              className="w-8 h-8"
              style={{ color: `hsl(${buttonColor})` }}
            />
          </div>
          
          {props.title && (
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: `hsl(${theme.colors.foreground})` }}
            >
              {props.title}
            </h2>
          )}
          
          {props.subtitle && (
            <p 
              className="text-lg opacity-80"
              style={{ color: `hsl(${theme.colors.foreground})` }}
            >
              {props.subtitle}
            </p>
          )}
        </div>
        
        <GlassCard
          className="p-8 animate-fade-up"
          intensity="medium"
          glow
          glowColor={`hsl(${buttonColor} / 0.1)`}
          style={{ animationDelay: '200ms' }}
        >
          {isSubmitted ? (
            <div className="flex flex-col items-center gap-4 py-8 animate-scale-in">
              <div 
                className="p-4 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, hsl(142 76% 36% / 0.2), hsl(142 76% 36% / 0.1))',
                }}
              >
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <p 
                className="text-xl font-medium text-center"
                style={{ color: `hsl(${theme.colors.foreground})` }}
              >
                {props.successMessage || 'Thank you! We\'ll get back to you soon.'}
              </p>
            </div>
          ) : (
            <form 
              className="space-y-6"
              onSubmit={handleSubmit}
            >
              {props.fields?.map((field, index) => (
                <div 
                  key={field.id} 
                  className="space-y-2 animate-fade-up"
                  style={{ animationDelay: `${index * 50 + 300}ms` }}
                >
                  {field.type !== 'checkbox' && (
                    <Label 
                      htmlFor={field.id}
                      className="text-sm font-medium"
                      style={{ color: `hsl(${theme.colors.foreground})` }}
                    >
                      {field.label}
                      {field.required && (
                        <span 
                          className="ml-1"
                          style={{ color: 'hsl(0 84% 60%)' }}
                        >
                          *
                        </span>
                      )}
                    </Label>
                  )}
                  {renderField(field)}
                </div>
              ))}
              
              <div className="pt-4">
                <ShimmerButton
                  type="submit"
                  variant="glow"
                  size="lg"
                  className="w-full"
                  backgroundColor={`hsl(${buttonColor})`}
                  textColor={`hsl(${buttonTextColor})`}
                  disabled={isEditing}
                >
                  <Send className="h-4 w-4 mr-2" />
                  {props.submitText || 'Send Message'}
                </ShimmerButton>
              </div>
            </form>
          )}
        </GlassCard>
      </div>
    </section>
  );
};

export default ContactFormBlock;
