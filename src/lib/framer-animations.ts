// Animation configurations extracted from Framer template
// Use with Framer Motion in Next.js components

export const springConfigs = {
  gentle: {
    damping: 60,
    mass: 1,
    stiffness: 320,
  },
  default: {
    damping: 50,
    mass: 1,
    stiffness: 125,
  },
  snappy: {
    damping: 30,
    mass: 1,
    stiffness: 150,
  },
  smooth: {
    bounce: 0.2,
    duration: 0.6,
  },
} as const;

export const easings = {
  smooth: [0.72, 0.21, 0.36, 1.01],
  gentle: [0.67, 0.33, 0.23, 1.02],
  soft: [0.53, 0.27, 0.4, 1],
} as const;

export const appearAnimations = {
  // Fade with subtle scale (default)
  fadeScale: {
    initial: { opacity: 0.001, scale: 1, x: 0, y: 0, rotate: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring" as const,
        ...springConfigs.default,
        delay: 0.5,
      },
    },
  },

  // Scale up from 50%
  scaleUp: {
    initial: { opacity: 0.001, scale: 0.5, x: 0, y: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        delay: 0,
        duration: 1.6,
        ease: easings.smooth,
        type: "tween" as const,
      },
    },
  },

  // Scale up from 70%
  scaleUpLarge: {
    initial: { opacity: 0.001, scale: 0.7, x: 0, y: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0,
        duration: 1.6,
        ease: easings.gentle,
        type: "tween" as const,
      },
    },
  },

  // Smooth scale up
  scaleUpSmooth: {
    initial: { opacity: 0.001, scale: 0.5, x: 0, y: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0,
        duration: 1.8,
        ease: easings.soft,
        type: "tween" as const,
      },
    },
  },

  // Dramatic scale from 30%
  scaleUpDramatic: {
    initial: { opacity: 0.001, scale: 0.3, x: 0, y: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0,
        duration: 2,
        ease: easings.soft,
        type: "tween" as const,
      },
    },
  },

  // Simple fade in
  fadeIn: {
    initial: { opacity: 0.001, x: 0, y: 0 },
    animate: {
      opacity: 1,
      transition: {
        delay: 0,
        duration: 2,
        ease: easings.soft,
        type: "tween" as const,
      },
    },
  },

  // Fade in subtle (for backgrounds)
  fadeInSubtle: {
    initial: { opacity: 0.001, y: 40 },
    animate: {
      opacity: 0.4,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 60,
        delay: 0.8,
        mass: 1,
        stiffness: 320,
      },
    },
  },

  // Slide up
  slideUp: {
    initial: { opacity: 1, y: 60 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        ...springConfigs.smooth,
        type: "spring" as const,
        delay: 0,
      },
    },
  },

  // Fade in with delay
  fadeInDelayed: {
    initial: { opacity: 0.001, x: 0, y: 0 },
    animate: {
      opacity: 1,
      transition: {
        ...springConfigs.smooth,
        type: "spring" as const,
        delay: 0.6,
        duration: 1.1,
      },
    },
  },

  // Slide up with perspective
  slideUpPerspective: {
    initial: {
      opacity: 0.001,
      y: 50,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 30,
        delay: 1,
        mass: 1,
        stiffness: 150,
      },
    },
  },
} as const;

export type AnimationType = keyof typeof appearAnimations;

// Breakpoints from Framer template
export const breakpoints = {
  mobile: 809.98,
  tablet: 1199.98,
  desktop: 1200,
} as const;

export const mediaQueries = {
  mobile: `(max-width: ${breakpoints.mobile}px)`,
  tablet: `(min-width: 810px) and (max-width: ${breakpoints.tablet}px)`,
  desktop: `(min-width: ${breakpoints.desktop}px)`,
} as const;
