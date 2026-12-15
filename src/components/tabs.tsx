import { Tabs as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Tabs = R.Root;
export const TabsList = forwardRef<ElementRef<typeof R.List>, ComponentPropsWithoutRef<typeof R.List>>(
  ({ className, ...props }, ref) => <R.List ref={ref} className={cn("sketch inline-flex h-11 items-center gap-1 bg-card p-1", className)} {...props} />
);
TabsList.displayName = "TabsList";
export const TabsTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, ...props }, ref) => <R.Trigger ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50 data-[state=active]:bg-peach", className)} {...props} />
);
TabsTrigger.displayName = "TabsTrigger";
export const TabsContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => <R.Content ref={ref} className={cn("font-body mt-4 outline-none", className)} {...props} />
);
TabsContent.displayName = "TabsContent";

