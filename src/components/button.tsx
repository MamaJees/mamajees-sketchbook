"use client";

import { Slot } from "radix-ui";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /**
   * `sketch` and `secondary` alias `outline` (card fill + peach hover) —
   * use for WhatsApp / secondary shop CTAs. Prefer `asChild` for links.
   */
  variant?: "primary" | "outline" | "ghost" | "sketch" | "secondary";
  asChild?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Boil the sketch border. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      asChild = false,
      type = "button",
      leadingIcon,
      trailingIcon,
      animate,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot.Root : "button";
    const resolved =
      variant === "sketch" || variant === "secondary" ? "outline" : variant;
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(
          "sketch-btn sketch-focus font-display inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-6 py-3.5 text-lg leading-relaxed font-bold tracking-tight transition-[transform,background-color,color,box-shadow] duration-150 ease-out",
          "[&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
          resolved === "primary" &&
            "bg-accent text-paper hover:opacity-90 enabled:active:scale-[0.96]",
          resolved === "outline" &&
            "bg-card text-ink hover:bg-peach/55 enabled:active:scale-[0.96]",
          resolved === "ghost" &&
            "bg-transparent text-ink hover:bg-peach/40 enabled:active:scale-[0.96]",
          sketchAnimateClass(animate),
          className,
        )}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {leadingIcon}
            {children}
            {trailingIcon}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";
