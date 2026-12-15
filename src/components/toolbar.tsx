import { Toolbar as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Toolbar = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch flex items-center gap-1 bg-card p-1", className)} {...props} />
);
Toolbar.displayName = "Toolbar";
export const ToolbarButton = forwardRef<ElementRef<typeof R.Button>, ComponentPropsWithoutRef<typeof R.Button>>(
  ({ className, ...props }, ref) => <R.Button ref={ref} className={cn("sketch-btn sketch-focus font-display inline-flex items-center gap-2 px-4 py-2 text-ink", className)} {...props} />
);
ToolbarButton.displayName = "ToolbarButton";
export const ToolbarSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("mx-1 w-px self-stretch bg-paper-deep", className)} {...props} />
);
ToolbarSeparator.displayName = "ToolbarSeparator";
export const ToolbarLink = R.Link;
export const ToolbarToggleGroup = R.ToggleGroup;
export const ToolbarToggleItem = R.ToggleItem;

