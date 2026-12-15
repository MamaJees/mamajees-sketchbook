import { RadioGroup as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

export const RadioGroup = forwardRef<
  ElementRef<typeof R.Root>,
  ComponentPropsWithoutRef<typeof R.Root>
>(({ className, ...props }, ref) => (
  <R.Root ref={ref} className={cn("grid gap-2", className)} {...props} />
));
RadioGroup.displayName = "RadioGroup";

export const RadioGroupItem = forwardRef<
  ElementRef<typeof R.Item>,
  ComponentPropsWithoutRef<typeof R.Item>
>(({ className, ...props }, ref) => (
  <R.Item
    ref={ref}
    className={cn(
      "sketch-btn sketch-focus flex h-5 w-5 items-center justify-center bg-card text-ink",
      className,
    )}
    {...props}
  >
    <R.Indicator className="flex items-center justify-center">
      <span className="sketch-blob block h-2.5 w-2.5 bg-ink" />
    </R.Indicator>
  </R.Item>
));
RadioGroupItem.displayName = "RadioGroupItem";
