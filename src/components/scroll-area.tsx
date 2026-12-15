import { ScrollArea as R } from "radix-ui";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";
import { cn } from "../lib/cn";
import { SketchScrollbar } from "./sketch-scrollbar";

export const ScrollArea = forwardRef<
  ElementRef<typeof R.Root>,
  ComponentPropsWithoutRef<typeof R.Root>
>(({ className, children, ...props }, ref) => (
  <R.Root ref={ref} className={cn("relative overflow-hidden", className)} {...props}>
    <R.Viewport className="h-full w-full rounded-[inherit]">{children}</R.Viewport>
    <SketchScrollbar />
    <R.Corner />
  </R.Root>
));
ScrollArea.displayName = "ScrollArea";
