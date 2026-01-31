"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  HTMLInputElement,
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onValueChange'> & {
    min?: number
    max?: number
    step?: number
    value?: number[]
    onValueChange?: (value: number[]) => void
  }
>(({ className, min = 0, max = 100, step = 1, value, onValueChange, ...props }, ref) => {
  // Simplified to single value slider for now as default HTML input range only supports one
  // But mimicing the API of receiving an array
  const val = value ? value[0] : 0

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange?.([parseFloat(e.target.value)])
  }

  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={val}
      onChange={handleChange}
      className={cn(
        "flex w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Slider.displayName = "Slider"

export { Slider }
