import { Slider as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Slider = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => (
    <R.Root ref={ref} className={cn("relative flex w-full touch-none items-center select-none", className)} {...props}>
      <R.Track className="sketch relative h-2 w-full grow overflow-hidden bg-paper-deep">
        <R.Range className="absolute h-full bg-coral" />
      </R.Track>
      <R.Thumb className="sketch-btn sketch-focus block h-5 w-5 bg-card" />
    </R.Root>
  )
);
Slider.displayName = "Slider";

