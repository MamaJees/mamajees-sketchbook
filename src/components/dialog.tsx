import { Dialog as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Dialog = R.Root;
export const DialogTrigger = R.Trigger;
export const DialogPortal = R.Portal;
export const DialogClose = R.Close;
export const DialogOverlay = forwardRef<ElementRef<typeof R.Overlay>, ComponentPropsWithoutRef<typeof R.Overlay>>(
  ({ className, ...props }, ref) => <R.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-pen/40", className)} {...props} />
);
DialogOverlay.displayName = "DialogOverlay";
export const DialogContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, children, ...props }, ref) => (
    <R.Portal>
      <DialogOverlay />
      <R.Content ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in fixed top-1/2 left-1/2 z-50 w-[min(92vw,32rem)] -translate-x-1/2 -translate-y-1/2 p-6", className)} {...props}>
        {children}
      </R.Content>
    </R.Portal>
  )
);
DialogContent.displayName = "DialogContent";
export const DialogTitle = forwardRef<ElementRef<typeof R.Title>, ComponentPropsWithoutRef<typeof R.Title>>(
  ({ className, ...props }, ref) => <R.Title ref={ref} className={cn("font-display text-xl text-ink", className)} {...props} />
);
DialogTitle.displayName = "DialogTitle";
export const DialogDescription = forwardRef<ElementRef<typeof R.Description>, ComponentPropsWithoutRef<typeof R.Description>>(
  ({ className, ...props }, ref) => <R.Description ref={ref} className={cn("font-body mt-2 text-sm text-graphite", className)} {...props} />
);
DialogDescription.displayName = "DialogDescription";

