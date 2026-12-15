import { Toast as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const ToastProvider = R.Provider;
export const ToastViewport = forwardRef<ElementRef<typeof R.Viewport>, ComponentPropsWithoutRef<typeof R.Viewport>>(
  ({ className, ...props }, ref) => <R.Viewport ref={ref} className={cn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:top-auto sm:right-0 sm:bottom-0 sm:flex-col md:max-w-[420px]", className)} {...props} />
);
ToastViewport.displayName = "ToastViewport";
export const Toast = forwardRef<ElementRef<typeof R.Root>, ComponentPropsWithoutRef<typeof R.Root>>(
  ({ className, ...props }, ref) => <R.Root ref={ref} className={cn("sketch-card z-50 min-w-[12rem] bg-card p-2 text-ink shadow-none outline-none data-[state=open]:animate-in relative flex w-full items-center justify-between gap-4 p-4", className)} {...props} />
);
Toast.displayName = "Toast";
export const ToastTitle = forwardRef<ElementRef<typeof R.Title>, ComponentPropsWithoutRef<typeof R.Title>>(
  ({ className, ...props }, ref) => <R.Title ref={ref} className={cn("font-display text-sm", className)} {...props} />
);
ToastTitle.displayName = "ToastTitle";
export const ToastDescription = forwardRef<ElementRef<typeof R.Description>, ComponentPropsWithoutRef<typeof R.Description>>(
  ({ className, ...props }, ref) => <R.Description ref={ref} className={cn("font-body text-sm text-graphite", className)} {...props} />
);
ToastDescription.displayName = "ToastDescription";
export const ToastClose = R.Close;
export const ToastAction = R.Action;

