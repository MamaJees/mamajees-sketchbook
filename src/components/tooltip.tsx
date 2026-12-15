import { Tooltip as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const TooltipProvider = R.Provider;
export const Tooltip = R.Root;
export const TooltipTrigger = R.Trigger;
export const TooltipContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, sideOffset = 6, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} sideOffset={sideOffset} className={cn("sketch z-50 bg-ink px-3 py-1.5 font-body text-sm text-paper", className)} {...props} />
    </R.Portal>
  )
);
TooltipContent.displayName = "TooltipContent";

