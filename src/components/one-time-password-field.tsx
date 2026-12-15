import { unstable_OneTimePasswordField as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

export const OneTimePasswordField = R.Root;
export const OneTimePasswordFieldInput = forwardRef<
  ElementRef<typeof R.Input>,
  ComponentPropsWithoutRef<typeof R.Input>
>(({ className, ...props }, ref) => (
  <R.Input
    ref={ref}
    className={cn(
      "sketch-input sketch-focus font-display h-12 w-10 bg-card text-center text-lg",
      className,
    )}
    {...props}
  />
));
OneTimePasswordFieldInput.displayName = "OneTimePasswordFieldInput";
export const OneTimePasswordFieldHiddenInput = R.HiddenInput;
