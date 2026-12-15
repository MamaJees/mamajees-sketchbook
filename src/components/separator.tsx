import { Separator as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Separator = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
    <R.Root ref={ref} decorative={decorative} orientation={orientation} className={cn("shrink-0 bg-paper-deep", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className)} {...props} />
  )
);
Separator.displayName = "Separator";

