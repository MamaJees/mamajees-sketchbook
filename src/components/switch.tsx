import { Switch as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

export const Switch = forwardRef<
  ElementRef<typeof R.Root>,
  ComponentPropsWithoutRef<typeof R.Root>
>(({ className, ...props }, ref) => (
  <R.Root
    ref={ref}
    className={cn(
      "sketch-btn sketch-focus peer inline-flex h-7 w-12 shrink-0 cursor-pointer items-center bg-paper-deep transition-[background-color] duration-150 ease-out data-[state=checked]:bg-ink",
      className,
    )}
    {...props}
  >
    <R.Thumb
      className={cn(
        "sketch-switch-thumb sketch-blob pointer-events-none block h-[1.15rem] w-[1.15rem] translate-x-0.5",
        "transition-transform duration-150 ease-out will-change-transform",
        "data-[state=checked]:translate-x-[1.45rem]",
      )}
    />
  </R.Root>
));
Switch.displayName = "Switch";
