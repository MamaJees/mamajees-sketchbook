import { Menubar as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Menubar = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch flex h-11 items-center gap-1 bg-card px-2", className)} {...props} />
);
Menubar.displayName = "Menubar";
export const MenubarMenu = R.Menu;
export const MenubarTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, ...props }, ref) => <R.Trigger ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50", className)} {...props} />
);
MenubarTrigger.displayName = "MenubarTrigger";
export const MenubarContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => (
    <R.Portal>
      <R.Content ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in", className)} {...props} />
    </R.Portal>
  )
);
MenubarContent.displayName = "MenubarContent";
export const MenubarItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => <R.Item ref={ref} className={cn("sketch-focus font-body relative flex cursor-default items-center rounded-[var(--radius-focus)] px-3 py-2 text-sm outline-none data-[highlighted]:bg-peach data-[disabled]:opacity-50", className)} {...props} />
);
MenubarItem.displayName = "MenubarItem";
export const MenubarSeparator = forwardRef<ElementRef<typeof R.Separator>, ComponentPropsWithoutRef<typeof R.Separator>>(
  ({ className, ...props }, ref) => <R.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-paper-deep", className)} {...props} />
);
MenubarSeparator.displayName = "MenubarSeparator";

