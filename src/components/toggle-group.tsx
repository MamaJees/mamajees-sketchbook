import { ToggleGroup as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const ToggleGroup = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("flex items-center gap-1", className)} {...props} />
);
ToggleGroup.displayName = "ToggleGroup";
export const ToggleGroupItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => <R.Item ref={ref} className={cn("sketch-btn sketch-focus font-display inline-flex items-center gap-2 px-4 py-2 text-ink data-[state=on]:bg-peach", className)} {...props} />
);
ToggleGroupItem.displayName = "ToggleGroupItem";

