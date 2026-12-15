import { Form as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Form = R.Root;
export const FormField = R.Field;
export const FormLabel = forwardRef<ElementRef<typeof R.Label>, ComponentPropsWithoutRef<typeof R.Label>>(
  ({ className, ...props }, ref) => <R.Label ref={ref} className={cn("font-body mb-1 block text-sm text-ink", className)} {...props} />
);
FormLabel.displayName = "FormLabel";
export const FormControl = R.Control;
export const FormMessage = forwardRef<ElementRef<typeof R.Message>, ComponentPropsWithoutRef<typeof R.Message>>(
  ({ className, ...props }, ref) => <R.Message ref={ref} className={cn("font-body mt-1 text-sm text-coral", className)} {...props} />
);
FormMessage.displayName = "FormMessage";
export const FormSubmit = R.Submit;

