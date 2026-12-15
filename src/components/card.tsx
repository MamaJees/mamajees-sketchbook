import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "card" | "note" | "peach";
};

export function Card({ className, tone = "card", children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "sketch-card font-body p-6 md:p-8 text-ink",
        tone === "card" && "bg-card",
        tone === "note" && "bg-sky",
        tone === "peach" && "bg-peach",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
