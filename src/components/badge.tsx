import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "plain" | "peach" | "sky";
  /** Boil the sketch border. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export function Badge({ className, tone = "plain", animate, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "sketch-pill font-body inline-flex items-center px-3 py-1 text-sm font-medium text-graphite",
        tone === "peach" && "bg-peach text-ink",
        tone === "sky" && "bg-sky text-ink",
        sketchAnimateClass(animate),
        className,
      )}
      {...props}
    />
  );
}

/** @deprecated Use Badge */
export const Tag = Badge;
