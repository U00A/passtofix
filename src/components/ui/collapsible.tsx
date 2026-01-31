"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const CollapsibleContext = React.createContext<{
  open: boolean
  onOpenChange: (open: boolean) => void
}>({
  open: false,
  onOpenChange: () => {},
})

const Collapsible = ({
  className,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
  defaultOpen = false,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = controlledOpen ?? uncontrolledOpen
  const onOpenChange = setControlledOpen ?? setUncontrolledOpen

  return (
    <CollapsibleContext.Provider value={{ open, onOpenChange }}>
      <div
        className={className}
        {...props}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  )
}

const CollapsibleTrigger = React.forwardRef<
  HTMLButtonElement,
  React.HTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ className, children, asChild, ...props }, ref) => {
  const { open, onOpenChange } = React.useContext(CollapsibleContext)
  
  if (asChild) {
     return React.cloneElement(children as React.ReactElement, {
      onClick: (e: React.MouseEvent) => {
        // @ts-ignore
        children.props.onClick?.(e)
        onOpenChange(!open)
      },
      // @ts-ignore
      ref: ref,
      ...props
    })
  }

  return (
    <button
      ref={ref}
      className={cn(className)}
      onClick={() => onOpenChange(!open)}
      {...props}
    >
      {children}
    </button>
  )
})
CollapsibleTrigger.displayName = "CollapsibleTrigger"

const CollapsibleContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { open } = React.useContext(CollapsibleContext)
  
  if (!open) return null;

  return (
    <div
      ref={ref}
      className={cn("overflow-hidden data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up", className)}
      {...props}
    >
      {children}
    </div>
  )
})
CollapsibleContent.displayName = "CollapsibleContent"

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
