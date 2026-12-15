import { NavigationMenu as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const NavigationMenu = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, children, ...props }, ref) => (
    <R.Root ref={ref} className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)} {...props}>
      {children}
      <NavigationMenuViewport />
    </R.Root>
  )
);
NavigationMenu.displayName = "NavigationMenu";
export const NavigationMenuList = forwardRef<ElementRef<typeof R.List>, ComponentPropsWithoutRef<typeof R.List>>(
  ({ className, ...props }, ref) => <R.List ref={ref} className={cn("font-body flex list-none items-center gap-1", className)} {...props} />
);
NavigationMenuList.displayName = "NavigationMenuList";
export const NavigationMenuItem = R.Item;
export const NavigationMenuTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, ...props }, ref) => <R.Trigger ref={ref} className={cn("sketch-btn sketch-focus font-display inline-flex items-center gap-2 px-4 py-2 text-ink", className)} {...props} />
);
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";
export const NavigationMenuContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => <R.Content ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in absolute top-0 left-0 w-auto", className)} {...props} />
);
NavigationMenuContent.displayName = "NavigationMenuContent";
export const NavigationMenuLink = R.Link;
const NavigationMenuViewport = forwardRef<ElementRef<typeof R.Viewport>, ComponentPropsWithoutRef<typeof R.Viewport>>(
  ({ className, ...props }, ref) => (
    <div className="absolute top-full left-0 flex justify-center">
      <R.Viewport ref={ref} className={cn("relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden md:w-[var(--radix-navigation-menu-viewport-width)]", className)} {...props} />
    </div>
  )
);
NavigationMenuViewport.displayName = "NavigationMenuViewport";

