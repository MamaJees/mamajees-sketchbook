import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "card" | "note" | "peach";
  /** Boil the sketch border. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export function Card({ className, tone = "card", animate, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "sketch-card font-body p-6 md:p-8 text-ink",
        tone === "card" && "bg-card",
        tone === "note" && "bg-sky",
        tone === "peach" && "bg-peach",
        sketchAnimateClass(animate),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
