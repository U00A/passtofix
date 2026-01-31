"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Toggle = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    pressed?: boolean
    onPressedChange?: (pressed: boolean) => any
    size?: 'sm' | 'md' | 'lg'
  }
>(({ className, pressed, onPressedChange, size = 'md', ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-pressed={pressed}
    onClick={() => onPressedChange?.(!pressed)}
    className={cn(
      "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
      size === 'sm' && "h-8 w-8",
      size === 'md' && "h-10 w-10",
      size === 'lg' && "h-12 w-12",
      pressed ? "bg-accent text-accent-foreground" : "bg-transparent",
      className
    )}
    data-state={pressed ? "on" : "off"}
    {...props}
  />
))

Toggle.displayName = "Toggle"

export { Toggle }
