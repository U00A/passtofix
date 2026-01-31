"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  className?: string;
  fullWidth?: boolean;
}

export function CTAButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  fullWidth = false
}: CTAButtonProps) {
  const baseStyles = 'group relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 overflow-hidden';
  
  const sizeStyles = {
    sm: 'px-6 py-2.5 text-sm',
    md: 'px-8 py-4 text-base',
    lg: 'px-10 py-5 text-lg'
  };

  const variantStyles = {
    primary: `
      bg-gradient-to-r from-primary to-accent text-primary-foreground
      hover:shadow-glow-lg hover:scale-105
    `,
    secondary: `
      bg-foreground text-background
      hover:bg-foreground/90 hover:scale-105
    `,
    outline: `
      border-2 border-primary text-primary
      hover:bg-primary hover:text-primary-foreground hover:scale-105
    `,
    ghost: `
      text-foreground hover:bg-foreground/10 hover:scale-105
    `
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className={`${size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'} 
          group-hover:-translate-x-1 transition-transform`} />
      )}
      
      <span className="relative z-10">{children}</span>
      
      {Icon && iconPosition === 'right' && (
        <Icon className={`${size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'} 
          group-hover:translate-x-1 transition-transform`} />
      )}
      
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
          translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {content}
    </button>
  );
}

// Button group component
interface ButtonGroupProps {
  children: React.ReactNode;
  direction?: 'horizontal' | 'vertical';
  className?: string;
}

export function ButtonGroup({ children, direction = 'horizontal', className = '' }: ButtonGroupProps) {
  const directionStyles = direction === 'horizontal' 
    ? 'flex-row' 
    : 'flex-col';

  return (
    <div className={`flex ${directionStyles} items-center gap-4 ${className}`}>
      {children}
    </div>
  );
}

// Animated CTA section component
interface CTASectionProps {
  title: string;
  description?: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
}

export function CTASection({
  title,
  description,
  primaryButton,
  secondaryButton
}: CTASectionProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-background" />
      
      {/* Animated blobs */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        animate={{
          y: [0, 50, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
        animate={{
          y: [0, -50, 0],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-gradient-primary">{title}</span>
            </h2>
            
            {description && (
              <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                {description}
              </p>
            )}

            <ButtonGroup>
              <CTAButton
                href={primaryButton.href}
                variant="primary"
                size="lg"
                icon={ArrowRight}
              >
                {primaryButton.text}
              </CTAButton>
              
              {secondaryButton && (
                <CTAButton
                  href={secondaryButton.href}
                  variant="outline"
                  size="lg"
                >
                  {secondaryButton.text}
                </CTAButton>
              )}
            </ButtonGroup>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
