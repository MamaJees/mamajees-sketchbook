import { Select as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


import { Check as LucideCheck, ChevronDown as LucideChevronDown } from "lucide-react";
import { doodlize } from "../icons/doodle-icon";

const Check = doodlize(LucideCheck);
const ChevronDown = doodlize(LucideChevronDown);
export const Select = R.Root;
export const SelectGroup = R.Group;
export const SelectValue = R.Value;
export const SelectTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, children, ...props }, ref) => (
    <R.Trigger ref={ref} className={cn("sketch-btn sketch-focus font-display inline-flex items-center gap-2 px-4 py-2 text-ink sketch-input w-full justify-between bg-card px-4 py-3", className)} {...props}>
      {children}
      <R.Icon>
        <ChevronDown className="h-4 w-4 opacity-70" />
      </R.Icon>
    </R.Trigger>
  )
);
SelectTrigger.displayName = "SelectTrigger";
export const SelectContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, children, position = "popper", ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} position={position} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in max-h-72 overflow-auto", className)} {...props}>
        <R.Viewport className="p-1">{children}</R.Viewport>
      </R.Content>
    </R.Portal>
  )
);
SelectContent.displayName = "SelectContent";
export const SelectLabel = forwardRef<ElementRef<typeof R.Label>, ComponentPropsWithoutRef<typeof R.Label>>(
  ({ className, ...props }, ref) => <R.Label ref={ref} className={cn("font-display px-3 py-2 text-sm", className)} {...props} />
);
SelectLabel.displayName = "SelectLabel";
export const SelectItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, children, ...props }, ref) => (
    <R.Item ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50 pl-8", className)} {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <R.ItemIndicator><Check className="h-4 w-4" /></R.ItemIndicator>
      </span>
      <R.ItemText>{children}</R.ItemText>
    </R.Item>
  )
);
SelectItem.displayName = "SelectItem";
export const SelectSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-paper-deep", className)} {...props} />
);
SelectSeparator.displayName = "SelectSeparator";

