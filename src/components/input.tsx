import type { InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  /** Boil the sketch border. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export function Input({ className, animate, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "sketch-input sketch-focus font-body w-full bg-card px-4 py-3 text-ink placeholder:text-graphite",
        sketchAnimateClass(animate),
        className,
      )}
      {...props}
    />
  );
}
