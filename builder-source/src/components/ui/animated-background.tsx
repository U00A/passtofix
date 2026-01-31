import * as React from "react";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "mesh" | "aurora" | "grid" | "dots" | "gradient";
  className?: string;
  children?: React.ReactNode;
}

export const AnimatedBackground = React.forwardRef<HTMLDivElement, AnimatedBackgroundProps>(
  ({ variant = "mesh", className, children, ...props }, ref) => {
    const getBackgroundClasses = () => {
      switch (variant) {
        case "mesh":
          return "bg-gradient-mesh animate-aurora-shift";
        case "aurora":
          return "bg-gradient-aurora animate-gradient-shift bg-[length:200%_200%]";
        case "grid":
          return "bg-grid-pattern";
        case "dots":
          return "bg-dot-pattern";
        case "gradient":
          return "bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10";
        default:
          return "";
      }
    };

    return (
      <div ref={ref} className={cn("relative min-h-screen overflow-hidden", className)} {...props}>
        {/* Background Layer */}
        <div
          className={cn(
            "absolute inset-0 -z-10",
            getBackgroundClasses()
          )}
        />
        
        {/* Optional floating orbs for mesh/aurora variants */}
        {(variant === "mesh" || variant === "aurora") && (
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl animate-float-slow -z-10" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-fuchsia-500/20 rounded-full blur-3xl animate-float-slow -z-10" style={{ animationDelay: "-3s" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float -z-10" style={{ animationDelay: "-1.5s" }} />
          </>
        )}
        
        {/* Content */}
        <div className="relative z-0">{children}</div>
      </div>
    );
  }
);

AnimatedBackground.displayName = "AnimatedBackground";

export default AnimatedBackground;