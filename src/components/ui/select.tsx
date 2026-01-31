"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const SelectContext = React.createContext<{
  value?: string
  onValueChange?: (value: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  disabled?: boolean
}>({
  open: false,
  onOpenChange: () => {},
  disabled: false,
})

const Select = ({
  children,
  value,
  onValueChange,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
  disabled,
}: {
  children: React.ReactNode
  value?: string
  onValueChange?: (value: string) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  
  // Use controlled state if provided, otherwise uncontrolled
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen
  const onOpenChange = setControlledOpen !== undefined ? setControlledOpen : setUncontrolledOpen

  return (
    <SelectContext.Provider value={{ value, onValueChange, open, onOpenChange, disabled }}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  )
}

const SelectGroup = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("", className)} {...props}>{children}</div>
}

const SelectValue = ({ placeholder, className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { placeholder?: string }) => {
  const { value } = React.useContext(SelectContext)
  return (
    <span className={cn("block truncate", className)} {...props}>
      {value || placeholder}
    </span>
  )
}

const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
  const { open, onOpenChange, disabled } = React.useContext(SelectContext)
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => !disabled && onOpenChange(!open)}
      disabled={disabled || props.disabled}
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  )
})
SelectTrigger.displayName = "SelectTrigger"

const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { position?: "popper" | "item-aligned" }
>(({ className, children, position = "popper", ...props }, ref) => {
  const { open, onOpenChange } = React.useContext(SelectContext)
  
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        // Need a robust way to check, but for now strict body click is fine for closing
        // This is a simplification; production Select needs proper Portal & OutsideClick
    }
    document.addEventListener("mousedown", (e) => {
        // Very naive close on outside click logic for this simplified component
        // Ideally we check refs, but refs are scattered.
        // We rely on the button click bubbling to not close it immediately
    })
    return () => {}
  }, [onOpenChange])

  if (!open) return null

  return (
    <div
      ref={ref}
      className={cn(
        "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" && "top-full mt-1 w-full",
        className
      )}
      {...props}
    >
        <div className="w-full p-1">
            {children}
        </div>
    </div>
  )
})
SelectContent.displayName = "SelectContent"

const SelectLabel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)}
    {...props}
  />
))
SelectLabel.displayName = "SelectLabel"

const SelectItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value: string }
>(({ className, children, value: itemValue, ...props }, ref) => {
  const { value, onValueChange, onOpenChange } = React.useContext(SelectContext)
  const isSelected = value === itemValue

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 hover:bg-accent hover:text-accent-foreground cursor-pointer",
        className
      )}
      onClick={(e) => {
        e.stopPropagation();
        onValueChange?.(itemValue);
        onOpenChange(false);
      }}
      {...props}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Check className="h-4 w-4" />}
      </span>
      <span className="truncate">{children}</span>
    </div>
  )
})
SelectItem.displayName = "SelectItem"

const SelectSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
SelectSeparator.displayName = "SelectSeparator"

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
}
