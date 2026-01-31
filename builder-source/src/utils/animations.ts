// Animation utility functions and class generators

export const staggerDelay = (index: number, baseDelay: number = 50): string => {
  return `${index * baseDelay}ms`;
};

export const staggeredChildren = (
  count: number,
  baseDelay: number = 50
): { style: { animationDelay: string } }[] => {
  return Array.from({ length: count }, (_, i) => ({
    style: { animationDelay: staggerDelay(i, baseDelay) },
  }));
};

// CSS class helpers for common animation patterns
export const animations = {
  fadeUp: "animate-fade-up opacity-0",
  fadeIn: "animate-fade-in",
  scaleIn: "animate-scale-in opacity-0",
  slideInRight: "animate-slide-in-right",
  slideInLeft: "animate-slide-in-left",
  slideInUp: "animate-slide-in-up",
  slideInDown: "animate-slide-in-down",
  float: "animate-float",
  floatSlow: "animate-float-slow",
  pulseGlow: "animate-pulse-glow",
  shimmer: "shimmer",
  gradientShift: "animate-gradient-shift",
  bounceSubtle: "animate-bounce-subtle",
} as const;

// Stagger classes for sequential animations
export const stagger = {
  1: "stagger-1",
  2: "stagger-2",
  3: "stagger-3",
  4: "stagger-4",
  5: "stagger-5",
  6: "stagger-6",
} as const;

// Hover effect classes
export const hoverEffects = {
  lift: "hover-lift",
  scale: "hover:scale-105 transition-transform duration-300",
  glow: "hover:shadow-glow transition-shadow duration-300",
  brightness: "hover:brightness-110 transition-all duration-300",
} as const;

// Interactive element classes
export const interactive = {
  press: "press-effect",
  underlineSweep: "underline-sweep",
  spotlight: "spotlight",
  glass: "glass-card",
} as const;
