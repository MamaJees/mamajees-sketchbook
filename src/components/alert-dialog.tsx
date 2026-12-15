import { AlertDialog as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const AlertDialog = R.Root;
export const AlertDialogTrigger = R.Trigger;
export const AlertDialogPortal = R.Portal;
export const AlertDialogOverlay = forwardRef<ElementRef<typeof R.Overlay>, ComponentPropsWithoutRef<typeof R.Overlay>>(
  ({ className, ...props }, ref) => (
    <R.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-pen/40", className)} {...props} />
  )
);
AlertDialogOverlay.displayName = "AlertDialogOverlay";
export const AlertDialogContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, ...props }, ref) => (
    <R.Portal>
      <AlertDialogOverlay />
      <R.Content ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in fixed top-1/2 left-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 -translate-y-1/2 p-6", className)} {...props} />
    </R.Portal>
  )
);
AlertDialogContent.displayName = "AlertDialogContent";
export const AlertDialogTitle = forwardRef<ElementRef<typeof R.Title>, ComponentPropsWithoutRef<typeof R.Title>>(
  ({ className, ...props }, ref) => <R.Title ref={ref} className={cn("font-display text-xl text-ink", className)} {...props} />
);
AlertDialogTitle.displayName = "AlertDialogTitle";
export const AlertDialogDescription = forwardRef<ElementRef<typeof R.Description>, ComponentPropsWithoutRef<typeof R.Description>>(
  ({ className, ...props }, ref) => <R.Description ref={ref} className={cn("font-body mt-2 text-graphite", className)} {...props} />
);
AlertDialogDescription.displayName = "AlertDialogDescription";
export const AlertDialogAction = R.Action;
export const AlertDialogCancel = R.Cancel;

