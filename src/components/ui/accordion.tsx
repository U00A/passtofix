"use client";

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

const Accordion = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { 
    type?: 'single' | 'multiple';
    collapsible?: boolean;
    defaultValue?: string | string[];
  }
>(({ className, type = 'single', collapsible = false, defaultValue, children, ...props }, ref) => {
  // Simple context for accordion state
  // ideally this should use context but for a quick mock we can just clone children
  return (
    <div ref={ref} className={cn("", className)} {...props}>
      {children}
    </div>
  )
})
Accordion.displayName = "Accordion"

const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value: string }
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("border-b", className)} {...props} />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
    // This is a naive implementation that doesn't actually toggle standard accordion logic 
    // without the context and state management of radix-ui.
    // For the migration, if the user interacts with it, it might not 'work' as a robust accordion yet without the full logic.
    // However, since we are prioritizing visual fidelity first, we will render it. 
    // Implementing a full custom accordion here is out of scope for a quick fix, 
    // but I'll add basic local state to make it somewhat functional if clicked.
    
    // Actually, to make it work 'visually' in the builder, let's just make it toggleable locally?
    // The issue is coordination between items.
    // For now, I will assume the parent handles it? No, Radix handles it.
    // I will implement a very basic toggle here.
    
    const [isOpen, setIsOpen] = React.useState(false)

    return (
      <div className="flex">
        <button
          ref={ref}
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
            className
          )}
          data-state={isOpen ? "open" : "closed"} // This helps with styles
          {...props}
        >
          {children}
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
        </button>
      </div>
  )
})
AccordionTrigger.displayName = "AccordionTrigger"

// We need a context to know if it's open for the content height animation. 
// Since I can't easily pass state down without context, I will make Content always visible if we don't have the context?
// Or I can just make a simplified version where the Content is adjacent and toggled by CSS or simple state.

// Re-thinking: A proper simple accordion needs context.
// Let's create a minimal Context.
const AccordionContext = React.createContext<{
    selected: string[];
    toggle: (value: string) => void;
}>({ selected: [], toggle: () => {} });

// Revised Accordion
const SimpleAccordion = ({ 
    type = 'single', 
    collapsible = false, 
    defaultValue, 
    children, 
    className,
    ...props 
}: any) => {
    const [selected, setSelected] = React.useState<string[]>(
        Array.isArray(defaultValue) ? defaultValue : (defaultValue ? [defaultValue] : [])
    );

    const toggle = (value: string) => {
        if (type === 'single') {
            if (selected.includes(value)) {
                 if (collapsible) setSelected([]);
            } else {
                setSelected([value]);
            }
        } else {
            // multiple
            if (selected.includes(value)) {
                setSelected(selected.filter(s => s !== value));
            } else {
                setSelected([...selected, value]);
            }
        }
    }

    return (
        <AccordionContext.Provider value={{ selected, toggle }}>
            <div className={cn("space-y-2", className)} {...props}>
                {children}
            </div>
        </AccordionContext.Provider>
    )
}

const SimpleAccordionItem = ({ value, children, className }: any) => {
    // We clone children to pass the value down? Or utilize the context in children components?
    // We can use context in Trigger and Content if they are children of this Item.
    // But they need to know WHICH value they correspond to. 
    // We can use a specialized Context for the Item.
    
    return (
        <AccordionItemContext.Provider value={{ value }}>
            <div className={cn("border-b", className)}>
                {children}
            </div>
        </AccordionItemContext.Provider>
    )
}

const AccordionItemContext = React.createContext<{ value: string }>({ value: '' });

const SimpleAccordionTrigger = ({ children, className, ...props }: any) => {
    const { selected, toggle } = React.useContext(AccordionContext);
    const { value } = React.useContext(AccordionItemContext);
    const isOpen = selected.includes(value);

    return (
        <div className="flex">
            <button
                type="button"
                onClick={() => toggle(value)}
                className={cn(
                    "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
                    className
                )}
                data-state={isOpen ? "open" : "closed"}
                {...props}
            >
                {children}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
            </button>
        </div>
    )
}

const SimpleAccordionContent = ({ children, className, ...props }: any) => {
    const { selected } = React.useContext(AccordionContext);
    const { value } = React.useContext(AccordionItemContext);
    const isOpen = selected.includes(value);

    if (!isOpen) return null;

    return (
        <div
            className={cn("overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down", className)}
            data-state={isOpen ? "open" : "closed"}
            {...props}
        >
            <div className="pb-4 pt-0">{children}</div>
        </div>
    )
}

// Exporting aliases to match shadcn import usage
export { 
    SimpleAccordion as Accordion, 
    SimpleAccordionItem as AccordionItem, 
    SimpleAccordionTrigger as AccordionTrigger, 
    SimpleAccordionContent as AccordionContent 
}
