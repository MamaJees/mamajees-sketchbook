import type { TextareaHTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { sketchAnimateClass } from "../theme/sketch-animate-class";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /** Boil the sketch border. Inherit `SketchAnimateProvider` when omitted. */
  animate?: boolean;
};

export function Textarea({ className, animate, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "sketch-input sketch-focus font-body min-h-28 w-full bg-card px-4 py-3 text-ink placeholder:text-graphite",
        sketchAnimateClass(animate),
        className,
      )}
      {...props}
    />
  );
}
