import { Progress as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Progress = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, value, ...props }, ref) => (
    <R.Root ref={ref} value={value} className={cn("sketch relative h-3 w-full overflow-hidden bg-paper-deep", className)} {...props}>
      <R.Indicator className="h-full bg-coral transition-all" style={{ width: `${value ?? 0}%` }} />
    </R.Root>
  )
);
Progress.displayName = "Progress";

