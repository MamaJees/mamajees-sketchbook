import type { TextareaHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "sketch-input sketch-focus font-body min-h-28 w-full bg-card px-4 py-3 text-ink placeholder:text-graphite",
        className,
      )}
      {...props}
    />
  );
}
