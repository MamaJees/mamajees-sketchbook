import { Accordion as R } from "radix-ui";
import { cn } from "../lib/cn";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";


export const Accordion = R.Root;
export const AccordionItem = forwardRef<ElementRef<typeof R.Item>, ComponentPropsWithoutRef<typeof R.Item>>(
  ({ className, ...props }, ref) => <R.Item ref={ref} className={cn("sketch border-b-0", className)} {...props} />
);
AccordionItem.displayName = "AccordionItem";
export const AccordionTrigger = forwardRef<ElementRef<typeof R.Trigger>, ComponentPropsWithoutRef<typeof R.Trigger>>(
  ({ className, children, ...props }, ref) => (
    <R.Header className="flex">
      <R.Trigger ref={ref} className={cn("sketch-btn sketch-focus font-display inline-flex items-center gap-2 px-4 py-2 text-ink w-full justify-between px-4 py-3", className)} {...props}>
        {children}
      </R.Trigger>
    </R.Header>
  )
);
AccordionTrigger.displayName = "AccordionTrigger";
export const AccordionContent = forwardRef<ElementRef<typeof R.Content>, ComponentPropsWithoutRef<typeof R.Content>>(
  ({ className, children, ...props }, ref) => (
    <R.Content ref={ref} className={cn("font-body overflow-hidden px-4 pb-4 text-sm text-graphite", className)} {...props}>
      {children}
    </R.Content>
  )
);
AccordionContent.displayName = "AccordionContent";

