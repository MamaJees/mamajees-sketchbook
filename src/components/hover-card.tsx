import { HoverCard as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

export const HoverCard = R.Root;
export const HoverCardTrigger = R.Trigger;

export const HoverCardArrow = forwardRef<
  ElementRef<typeof R.Arrow>,
  ComponentPropsWithoutRef<typeof R.Arrow>
>(({ className, ...props }, ref) => (
  <R.Arrow
    ref={ref}
    width={14}
    height={8}
    className={cn("fill-card drop-shadow-[0_1px_0_var(--sketch-ink)]", className)}
    {...props}
  />
));
HoverCardArrow.displayName = "HoverCardArrow";

export const HoverCardContent = forwardRef<
  ElementRef<typeof R.Content>,
  ComponentPropsWithoutRef<typeof R.Content> & { showArrow?: boolean }
>(({ className, sideOffset = 10, align = "center", children, showArrow = true, ...props }, ref) => (
  <R.Portal>
    <R.Content
      ref={ref}
      sideOffset={sideOffset}
      align={align}
      className={cn(
        "sketch sketch-hover-card z-50 w-72 overflow-hidden bg-card p-0 font-body text-ink outline-none",
        className,
      )}
      {...props}
    >
      {children}
      {showArrow ? <HoverCardArrow /> : null}
    </R.Content>
  </R.Portal>
));
HoverCardContent.displayName = "HoverCardContent";
