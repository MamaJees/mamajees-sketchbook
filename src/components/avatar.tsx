import { Avatar as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Avatar = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch relative flex h-10 w-10 shrink-0 overflow-hidden", className)} {...props} />
);
Avatar.displayName = "Avatar";
export const AvatarImage = forwardRef<ElementRef<typeof R.Image>, ComponentPropsWithoutRef<typeof R.Image>>(
  ({ className, ...props }, ref) => <R.Image ref={ref} className={cn("aspect-square h-full w-full object-cover", className)} {...props} />
);
AvatarImage.displayName = "AvatarImage";
export const AvatarFallback = forwardRef<ElementRef<typeof R.Fallback>, ComponentPropsWithoutRef<typeof R.Fallback>>(
  ({ className, ...props }, ref) => <R.Fallback ref={ref} className={cn("flex h-full w-full items-center justify-center bg-peach font-display text-sm text-ink", className)} {...props} />
);
AvatarFallback.displayName = "AvatarFallback";

