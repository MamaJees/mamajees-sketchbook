import { Popover as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

export const Popover = R.Root;
export const PopoverTrigger = R.Trigger;
export const PopoverAnchor = R.Anchor;
export const PopoverClose = R.Close;
export const PopoverTitle = R.Title;
export const PopoverDescription = R.Description;

export const PopoverArrow = forwardRef<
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
PopoverArrow.displayName = "PopoverArrow";

export const PopoverContent = forwardRef<
  ElementRef<typeof R.Content>,
  ComponentPropsWithoutRef<typeof R.Content> & { showArrow?: boolean }
>(
  (
    { className, align = "center", sideOffset = 10, children, showArrow = true, ...props },
    ref,
  ) => (
    <R.Portal>
      <R.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "sketch sketch-bubble z-50 w-72 bg-card p-4 font-body text-ink outline-none",
          className,
        )}
        {...props}
      >
        {children}
        {showArrow ? <PopoverArrow /> : null}
      </R.Content>
    </R.Portal>
  ),
);
PopoverContent.displayName = "PopoverContent";
