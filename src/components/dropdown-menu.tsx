import { DropdownMenu as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


import {
  Check as LucideCheck,
  ChevronRight as LucideChevronRight,
  Circle as LucideCircle,
} from "lucide-react";
import { doodlize } from "../icons/doodle-icon";

const Check = doodlize(LucideCheck);
const ChevronRight = doodlize(LucideChevronRight);
const Circle = doodlize(LucideCircle);
export const DropdownMenu = R.Root;
export const DropdownMenuTrigger = R.Trigger;
export const DropdownMenuGroup = R.Group;
export const DropdownMenuPortal = R.Portal;
export const DropdownMenuSub = R.Sub;
export const DropdownMenuRadioGroup = R.RadioGroup;
export const DropdownMenuSubTrigger = forwardRef<ElementRef<typeof R.SubTrigger>, ComponentPropsWithoutRef<typeof R.SubTrigger> & { inset?: boolean }>(
  ({ className, inset, children, ...props }, ref) => (
    <R.SubTrigger ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50", inset && "pl-8", className)} {...props}>
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </R.SubTrigger>
  )
);
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";
export const DropdownMenuSubContent = forwardRef<ElementRef<typeof R.SubContent>, ComponentPropsWithoutRef<typeof R.SubContent>>(
  ({ className, ...props }, ref) => <R.SubContent ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in", className)} {...props} />
);
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";
export const DropdownMenuContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in", className)} {...props} />
    </R.Portal>
  )
);
DropdownMenuContent.displayName = "DropdownMenuContent";
export const DropdownMenuItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item> & { inset?: boolean }>(
  ({ className, inset, ...props }, ref) => <R.Item ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50", inset && "pl-8", className)} {...props} />
);
DropdownMenuItem.displayName = "DropdownMenuItem";
export const DropdownMenuCheckboxItem = forwardRef<ElementRef<typeof R.CheckboxItem>, ComponentPropsWithoutRef<typeof R.CheckboxItem>>(
  ({ className, children, checked, ...props }, ref) => (
    <R.CheckboxItem ref={ref} checked={checked} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50 pl-8", className)} {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <R.ItemIndicator><Check className="h-4 w-4" /></R.ItemIndicator>
      </span>
      {children}
    </R.CheckboxItem>
  )
);
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";
export const DropdownMenuRadioItem = forwardRef<ElementRef<typeof R.RadioItem>, ComponentPropsWithoutRef<typeof R.RadioItem>>(
  ({ className, children, ...props }, ref) => (
    <R.RadioItem ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50 pl-8", className)} {...props}>
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <R.ItemIndicator><Circle className="h-2 w-2 fill-current" /></R.ItemIndicator>
      </span>
      {children}
    </R.RadioItem>
  )
);
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";
export const DropdownMenuLabel = forwardRef<ElementRef<typeof R.Label>, ComponentPropsWithoutRef<typeof R.Label> & { inset?: boolean }>(
  ({ className, inset, ...props }, ref) => <R.Label ref={ref} className={cn("font-display px-3 py-2 text-sm text-ink", inset && "pl-8", className)} {...props} />
);
DropdownMenuLabel.displayName = "DropdownMenuLabel";
export const DropdownMenuSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-paper-deep", className)} {...props} />
);
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

