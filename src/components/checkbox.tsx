import { Checkbox as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


import { Check as LucideCheck } from "lucide-react";
import { doodlize } from "../icons/doodle-icon";

const Check = doodlize(LucideCheck);
export const Checkbox = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => (
    <R.Root ref={ref} className={cn("sketch-btn sketch-focus flex h-5 w-5 items-center justify-center bg-card text-ink data-[state=checked]:bg-ink data-[state=checked]:text-paper", className)} {...props}>
      <R.Indicator className="flex items-center justify-center">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </R.Indicator>
    </R.Root>
  )
);
Checkbox.displayName = "Checkbox";

