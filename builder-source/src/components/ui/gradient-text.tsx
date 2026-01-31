import * as React from "react";
import { cn } from "@/lib/utils";

interface GradientTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "primary" | "accent" | "rainbow";
  animate?: boolean;
}

export const GradientText = React.forwardRef<HTMLSpanElement, GradientTextProps>(
  ({ children, className, variant = "default", animate = false, ...props }, ref) => {
    const getGradientClasses = () => {
      switch (variant) {
        case "primary":
          return "bg-gradient-to-r from-primary via-violet-600 to-primary";
        case "accent":
          return "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400";
        case "rainbow":
          return "bg-gradient-to-r from-violet-500 via-fuchsia-500 via-rose-500 via-orange-500 via-yellow-500 via-emerald-500 to-cyan-500";
        default:
          return "bg-gradient-to-r from-foreground via-violet-600 to-foreground";
      }
    };

    return (
      <span
        ref={ref}
        className={cn(
          "bg-clip-text text-transparent bg-[length:200%_auto]",
          getGradientClasses(),
          animate && "animate-text-gradient",
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

GradientText.displayName = "GradientText";

export default GradientText;