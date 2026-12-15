import { unstable_PasswordToggleField as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef, ReactNode } from "react";
import { forwardRef } from "react";

type RootProps = ComponentPropsWithoutRef<typeof R.Root> & {
  className?: string;
  children?: ReactNode;
};

/** Relative wrapper so the toggle can center against the input. */
export function PasswordToggleField({ className, children, ...props }: RootProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <R.Root {...props}>{children}</R.Root>
    </div>
  );
}

export const PasswordToggleFieldInput = forwardRef<
  ElementRef<typeof R.Input>,
  ComponentPropsWithoutRef<typeof R.Input>
>(({ className, ...props }, ref) => (
  <R.Input
    ref={ref}
    className={cn(
      "sketch-input sketch-focus font-body w-full bg-card px-4 py-3 pr-14 text-base",
      className,
    )}
    {...props}
  />
));
PasswordToggleFieldInput.displayName = "PasswordToggleFieldInput";

export const PasswordToggleFieldToggle = forwardRef<
  ElementRef<typeof R.Toggle>,
  ComponentPropsWithoutRef<typeof R.Toggle>
>(({ className, children, ...props }, ref) => (
  <R.Toggle
    ref={ref}
    className={cn(
      "sketch-focus absolute inset-y-0 right-0 z-10 flex items-center px-3",
      "font-hand text-sm text-graphite hover:text-ink",
      className,
    )}
    {...props}
  >
    {children ?? <PasswordToggleFieldSlot hidden="Show" visible="Hide" />}
  </R.Toggle>
));
PasswordToggleFieldToggle.displayName = "PasswordToggleFieldToggle";

export const PasswordToggleFieldSlot = R.Slot;
export const PasswordToggleFieldIcon = R.Icon;
