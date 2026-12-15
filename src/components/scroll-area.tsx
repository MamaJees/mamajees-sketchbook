import { ScrollArea as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

export const ScrollArea = forwardRef<
  ElementRef<typeof R.Root>,
  ComponentPropsWithoutRef<typeof R.Root>
>(({ className, children, ...props }, ref) => (
  <R.Root ref={ref} className={cn("relative overflow-hidden", className)} {...props}>
    <R.Viewport className="h-full w-full rounded-[inherit]">{children}</R.Viewport>
    <ScrollBar />
    <R.Corner />
  </R.Root>
));
ScrollArea.displayName = "ScrollArea";

export const ScrollBar = forwardRef<
  ElementRef<typeof R.Scrollbar>,
  ComponentPropsWithoutRef<typeof R.Scrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <R.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn("sketch-scrollbar", className)}
    {...props}
  >
    <R.Thumb className="sketch-scroll-thumb" />
  </R.Scrollbar>
));
ScrollBar.displayName = "ScrollBar";
